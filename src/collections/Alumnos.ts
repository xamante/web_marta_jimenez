import type { CollectionConfig } from 'payload'

import { personal, personalOPropiaCuentaDeAlumno } from '@/access'
import { correoRecuperacion, correoVerificacion } from '@/lib/correos'

/**
 * Alumnado de los cursos. Las cuentas se crean desde la web pública, no desde el panel,
 * y no dan acceso al panel.
 */
export const Alumnos: CollectionConfig = {
  slug: 'alumnos',
  typescript: { interface: 'Alumno' },
  labels: {
    singular: 'Alumna o alumno',
    plural: 'Alumnado',
  },
  admin: {
    hideAPIURL: true,
    group: 'Cursos',
    useAsTitle: 'email',
    defaultColumns: ['nombre', 'email', '_verified', 'createdAt'],
    description:
      'Personas con cuenta en la web. Se registran ellas mismas; para dar o retirar el acceso a un curso, usa «Matrículas y ventas».',
  },
  auth: {
    // Dos semanas de sesión.
    tokenExpiration: 60 * 60 * 24 * 14,
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
    verify: {
      generateEmailSubject: () => correoVerificacion.asunto,
      generateEmailHTML: ({ token, user }) =>
        correoVerificacion.html({ nombre: user?.nombre, token }),
    },
    forgotPassword: {
      generateEmailSubject: () => correoRecuperacion.asunto,
      generateEmailHTML: (args) =>
        correoRecuperacion.html({ nombre: args?.user?.nombre, token: args?.token ?? '' }),
    },
  },
  access: {
    // El registro pasa por el formulario de la web, que valida y limita los intentos.
    // y lo mismo cambiar la contraseña o borrar la cuenta, que piden la contraseña actual.
    create: personal,
    read: personalOPropiaCuentaDeAlumno,
    update: personal,
    delete: personal,
  },
  hooks: {
    beforeDelete: [
      // Al borrar una cuenta se borran antes sus matrículas: no queda ningún dato personal.
      async ({ id, req }) => {
        await req.payload.delete({
          collection: 'matriculas',
          where: { alumno: { equals: id } },
          req,
        })
      },
    ],
  },
  fields: [
    {
      name: 'nombre',
      label: 'Nombre',
      type: 'text',
      required: true,
      maxLength: 120,
    },
  ],
}

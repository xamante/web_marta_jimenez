import type { CollectionConfig } from 'payload'

import { soloTecnico, soloTecnicoEnCampo, tecnicoOPropiaCuenta } from '@/access'

/**
 * Personas con acceso al panel.
 *
 * - Autora: gestiona el contenido (agenda, libros, imágenes, mensajes) y su propia cuenta.
 * - Técnico: además, crea y borra usuarios y cambia sus roles.
 *
 * La primera cuenta que se crea es siempre de técnico.
 */
export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: 'Usuario',
    plural: 'Usuarios',
  },
  admin: {
    group: 'Administración',
    useAsTitle: 'email',
    defaultColumns: ['nombre', 'email', 'rol'],
  },
  auth: {
    // Bloqueo temporal tras varios intentos fallidos.
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
  },
  access: {
    create: soloTecnico,
    read: tecnicoOPropiaCuenta,
    update: tecnicoOPropiaCuenta,
    delete: soloTecnico,
  },
  hooks: {
    beforeChange: [
      async ({ data, operation, req }) => {
        if (operation !== 'create') return data

        const { totalDocs } = await req.payload.count({ collection: 'users', req })

        return totalDocs === 0 ? { ...data, rol: 'tecnico' } : data
      },
    ],
  },
  fields: [
    {
      name: 'nombre',
      label: 'Nombre',
      type: 'text',
      maxLength: 120,
    },
    {
      name: 'rol',
      label: 'Rol',
      type: 'select',
      required: true,
      defaultValue: 'autora',
      options: [
        { label: 'Autora', value: 'autora' },
        { label: 'Técnico', value: 'tecnico' },
      ],
      access: {
        create: soloTecnicoEnCampo,
        update: soloTecnicoEnCampo,
      },
      admin: {
        description:
          'La autora gestiona el contenido. El técnico, además, administra los usuarios.',
      },
    },
  ],
}

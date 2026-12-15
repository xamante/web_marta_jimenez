import { APIError, type CollectionConfig } from 'payload'

import { personal, personalEnCampo, personalOPropiasMatriculas } from '@/access'

/**
 * Une a una persona con un curso. La crea el servidor cuando Stripe confirma un pago,
 * o el personal a mano (invitaciones). Retirarla quita el acceso sin borrar el registro.
 */
/** Campos que solo escribe el servidor (el aviso de pago de Stripe). */
const nadieEnCampo = () => false

export const Matriculas: CollectionConfig = {
  slug: 'matriculas',
  typescript: { interface: 'Matricula' },
  labels: {
    singular: 'Matrícula',
    plural: 'Matrículas y ventas',
  },
  admin: {
    hideAPIURL: true,
    group: 'Cursos',
    defaultColumns: ['alumno', 'curso', 'estado', 'origen', 'importe', 'createdAt'],
    description:
      'Quién tiene acceso a qué curso. Las compras llegan solas desde Stripe. Para invitar a alguien, crea una matrícula; para quitar un acceso, cambia su estado a «Retirada».',
  },
  defaultSort: '-createdAt',
  access: {
    read: personalOPropiasMatriculas,
    create: personal,
    update: personal,
    delete: personal,
  },
  hooks: {
    beforeValidate: [
      // Una sola matrícula por persona y curso.
      async ({ data, operation, originalDoc, req }) => {
        const alumno = data?.alumno ?? originalDoc?.alumno
        const curso = data?.curso ?? originalDoc?.curso

        if (!alumno || !curso) return data

        const { docs } = await req.payload.find({
          collection: 'matriculas',
          where: { and: [{ alumno: { equals: alumno } }, { curso: { equals: curso } }] },
          depth: 0,
          limit: 2,
          req,
        })

        const otra = docs.find((doc) => operation === 'create' || doc.id !== originalDoc?.id)

        if (otra) {
          throw new APIError(
            'Esa persona ya tiene una matrícula en ese curso. Cambia el estado de la que existe.',
            400,
            undefined,
            true,
          )
        }

        return data
      },
    ],
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'alumno',
          label: 'Alumna o alumno',
          type: 'relationship',
          relationTo: 'alumnos',
          required: true,
        },
        {
          name: 'curso',
          label: 'Curso',
          type: 'relationship',
          relationTo: 'cursos',
          required: true,
        },
      ],
    },
    {
      name: 'estado',
      label: 'Estado',
      type: 'select',
      required: true,
      defaultValue: 'activa',
      options: [
        { label: 'Activa', value: 'activa' },
        { label: 'Retirada', value: 'retirada' },
      ],
      admin: {
        description: 'Una devolución en Stripe la retira automáticamente.',
      },
    },
    {
      name: 'origen',
      label: 'Origen',
      type: 'select',
      required: true,
      defaultValue: 'manual',
      options: [
        { label: 'Compra', value: 'compra' },
        { label: 'Invitación', value: 'manual' },
      ],
      // Solo el servidor marca una matrícula como compra.
      access: { create: nadieEnCampo, update: nadieEnCampo },
      admin: { position: 'sidebar', readOnly: true },
    },
    {
      name: 'importe',
      label: 'Importe pagado (€)',
      type: 'number',
      access: { create: nadieEnCampo, update: nadieEnCampo },
      admin: { position: 'sidebar', readOnly: true },
    },
    {
      name: 'pagadoEl',
      label: 'Fecha del pago',
      type: 'date',
      access: { create: nadieEnCampo, update: nadieEnCampo },
      admin: { position: 'sidebar', readOnly: true },
    },
    {
      name: 'renunciaDesistimiento',
      label: 'Aceptó el acceso inmediato',
      type: 'checkbox',
      access: { create: nadieEnCampo, update: nadieEnCampo },
      admin: {
        position: 'sidebar',
        readOnly: true,
        description:
          'Al comprar aceptó empezar el curso de inmediato y renunciar al derecho de desistimiento.',
      },
    },
    {
      name: 'stripeSesion',
      label: 'Sesión de pago en Stripe',
      type: 'text',
      unique: true,
      index: true,
      access: { create: nadieEnCampo, read: personalEnCampo, update: nadieEnCampo },
      admin: { position: 'sidebar', readOnly: true },
    },
    {
      name: 'stripePago',
      label: 'Pago en Stripe',
      type: 'text',
      index: true,
      access: { create: nadieEnCampo, read: personalEnCampo, update: nadieEnCampo },
      admin: { position: 'sidebar', readOnly: true },
    },
  ],
}

import type { CollectionConfig } from 'payload'

import { nadie, personal } from '@/access'

/**
 * Mensajes del formulario de contacto.
 * Se crean solo desde el servidor (acción del formulario); la API pública no puede
 * crearlos ni leerlos.
 */
export const Mensajes: CollectionConfig = {
  slug: 'mensajes',
  labels: {
    singular: 'Mensaje',
    plural: 'Mensajes',
  },
  admin: {
    hideAPIURL: true,
    group: 'Administración',
    useAsTitle: 'nombre',
    defaultColumns: ['nombre', 'email', 'createdAt'],
    description: 'Mensajes recibidos desde el formulario de contacto de la web.',
  },
  access: {
    create: nadie,
    read: personal,
    update: nadie,
    delete: personal,
  },
  fields: [
    {
      name: 'nombre',
      label: 'Nombre',
      type: 'text',
      required: true,
      maxLength: 120,
    },
    {
      name: 'email',
      label: 'Correo electrónico',
      type: 'email',
      required: true,
    },
    {
      name: 'mensaje',
      label: 'Mensaje',
      type: 'textarea',
      required: true,
      maxLength: 5000,
    },
  ],
}

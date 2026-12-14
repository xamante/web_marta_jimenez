import type { CollectionConfig } from 'payload'

import { conSesion, cualquiera } from '@/access'
import { revalidar } from '@/hooks/revalidar'
import { validarEnlace } from '@/lib/validar'

export const Colaboraciones: CollectionConfig = {
  slug: 'colaboraciones',
  typescript: { interface: 'Colaboracion' },
  labels: {
    singular: 'Antología o libro colectivo',
    plural: 'Antologías y libros colectivos',
  },
  admin: {
    hideAPIURL: true,
    group: 'Contenido',
    useAsTitle: 'titulo',
    defaultColumns: ['titulo', 'editorial', 'anio'],
    description: 'Libros de varios autores en los que participa. Se ordenan solos por año.',
  },
  defaultSort: '-anio',
  access: {
    read: cualquiera,
    create: conSesion,
    update: conSesion,
    delete: conSesion,
  },
  hooks: revalidar('colaboraciones'),
  fields: [
    {
      name: 'titulo',
      label: 'Título',
      type: 'text',
      required: true,
      maxLength: 200,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'editorial',
          label: 'Editorial',
          type: 'text',
          maxLength: 80,
        },
        {
          name: 'anio',
          label: 'Año',
          type: 'number',
          required: true,
          min: 1900,
          max: 2100,
        },
      ],
    },
    {
      name: 'descripcion',
      label: 'Descripción',
      type: 'textarea',
      maxLength: 400,
    },
    {
      name: 'url',
      label: 'Enlace',
      type: 'text',
      validate: validarEnlace,
      admin: { description: 'Opcional. Página del libro en la web de la editorial.' },
    },
  ],
}

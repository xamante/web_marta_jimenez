import type { CollectionConfig } from 'payload'

import { conSesion, cualquiera } from '@/access'
import { revalidar } from '@/hooks/revalidar'
import { validarEnlace } from '@/lib/validar'

export const Traducciones: CollectionConfig = {
  slug: 'traducciones',
  typescript: { interface: 'Traduccion' },
  labels: {
    singular: 'Traducción',
    plural: 'Traducciones',
  },
  admin: {
    hideAPIURL: true,
    group: 'Contenido',
    useAsTitle: 'titulo',
    defaultColumns: ['titulo', 'idioma', 'editorial', 'libro'],
    description: 'Ediciones en otros idiomas. Arrastra las filas para cambiar el orden en la web.',
  },
  orderable: true,
  access: {
    read: cualquiera,
    create: conSesion,
    update: conSesion,
    delete: conSesion,
  },
  hooks: revalidar('traducciones'),
  fields: [
    {
      name: 'titulo',
      label: 'Título de la edición',
      type: 'text',
      required: true,
      maxLength: 200,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'idioma',
          label: 'Idioma',
          type: 'text',
          required: true,
          maxLength: 40,
        },
        {
          name: 'editorial',
          label: 'Editorial',
          type: 'text',
          maxLength: 80,
        },
      ],
    },
    {
      name: 'libro',
      label: 'Libro original',
      type: 'relationship',
      relationTo: 'libros',
      admin: {
        description: 'Si se indica, la traducción aparece también en la ficha de ese libro.',
      },
    },
    {
      name: 'portada',
      label: 'Cubierta',
      type: 'upload',
      relationTo: 'media',
      required: true,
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

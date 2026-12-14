import {
  BoldFeature,
  FixedToolbarFeature,
  ItalicFeature,
  lexicalEditor,
  LinkFeature,
  ParagraphFeature,
} from '@payloadcms/richtext-lexical'
import type { CollectionConfig } from 'payload'

import { personal, publicadoOPersonal } from '@/access'
import { revalidar } from '@/hooks/revalidar'
import { aSlug } from '@/lib/slug'
import { validarEnlace } from '@/lib/validar'

export const Libros: CollectionConfig = {
  slug: 'libros',
  typescript: { interface: 'Libro' },
  labels: {
    singular: 'Libro',
    plural: 'Libros',
  },
  admin: {
    hideAPIURL: true,
    group: 'Contenido',
    useAsTitle: 'titulo',
    defaultColumns: ['titulo', 'editorial', 'anio', '_status'],
    description:
      'Arrastra las filas para cambiar el orden en la web. El primer libro de la lista es el que se destaca en la portada.',
    // Abre la ficha tal como quedará, también cuando el libro es un borrador.
    preview: (doc) =>
      typeof doc.slug === 'string' ? `/vista-previa?libro=${encodeURIComponent(doc.slug)}` : null,
  },
  orderable: true,
  versions: {
    drafts: true,
    maxPerDoc: 20,
  },
  access: {
    read: publicadoOPersonal,
    // Sin esta línea, cualquier sesión (también la del alumnado) podría leer los borradores.
    readVersions: personal,
    create: personal,
    update: personal,
    delete: personal,
  },
  // Las traducciones muestran el título de su libro original.
  hooks: revalidar('libros', 'traducciones'),
  fields: [
    {
      name: 'titulo',
      label: 'Título',
      type: 'text',
      required: true,
      maxLength: 200,
    },
    {
      name: 'slug',
      label: 'Dirección',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        description:
          'Final de la dirección de la ficha: /libros/… Si se deja vacío se crea a partir del título. Cambiarlo rompe los enlaces que ya existan.',
      },
      hooks: {
        beforeValidate: [
          ({ data, value }) => {
            if (typeof value === 'string' && value.trim()) return aSlug(value)
            if (typeof data?.titulo === 'string') return aSlug(data.titulo)

            return value
          },
        ],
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
      type: 'row',
      fields: [
        {
          name: 'genero',
          label: 'Género',
          type: 'text',
          maxLength: 60,
          admin: { description: 'Novela, relatos, poesía…' },
        },
        {
          name: 'editorial',
          label: 'Editorial',
          type: 'text',
          required: true,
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
      name: 'entradilla',
      label: 'Entradilla',
      type: 'textarea',
      maxLength: 400,
      admin: {
        description:
          'Una o dos frases que presentan el libro. También se usan al compartir la ficha.',
      },
    },
    {
      name: 'sinopsis',
      label: 'Sinopsis',
      type: 'richText',
      editor: lexicalEditor({
        features: () => [
          ParagraphFeature(),
          BoldFeature(),
          ItalicFeature(),
          LinkFeature({ enabledCollections: [] }),
          FixedToolbarFeature(),
        ],
      }),
    },
    {
      name: 'cita',
      label: 'Cita destacada',
      type: 'group',
      fields: [
        {
          name: 'texto',
          label: 'Texto',
          type: 'textarea',
          maxLength: 600,
          admin: { description: 'Sin comillas: la web las añade.' },
        },
        {
          name: 'autor',
          label: 'Quién lo dice',
          type: 'text',
          maxLength: 120,
        },
      ],
    },
    {
      name: 'premios',
      label: 'Premios y reconocimientos',
      labels: { singular: 'Premio', plural: 'Premios' },
      type: 'array',
      fields: [
        {
          name: 'premio',
          label: 'Premio',
          type: 'text',
          required: true,
          maxLength: 200,
        },
      ],
    },
    {
      name: 'enlaces',
      label: 'Enlaces',
      labels: { singular: 'Enlace', plural: 'Enlaces' },
      type: 'array',
      admin: {
        description:
          'Botones de la ficha: librerías, editorial, primeras páginas… El primero aparece destacado.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'etiqueta',
              label: 'Texto del botón',
              type: 'text',
              required: true,
              maxLength: 60,
            },
            {
              name: 'url',
              label: 'Dirección',
              type: 'text',
              required: true,
              validate: validarEnlace,
            },
          ],
        },
      ],
    },
    {
      name: 'presentacion',
      label: 'Vídeo de la presentación',
      type: 'group',
      fields: [
        {
          name: 'texto',
          label: 'Descripción',
          type: 'textarea',
          maxLength: 300,
        },
        {
          name: 'url',
          label: 'Dirección del vídeo',
          type: 'text',
          validate: validarEnlace,
        },
      ],
    },
  ],
}

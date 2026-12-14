import {
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  ItalicFeature,
  lexicalEditor,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  UnorderedListFeature,
} from '@payloadcms/richtext-lexical'
import { APIError, type CollectionConfig, type FieldAccess } from 'payload'

import { esPersonal, personal, publicadoOPersonal } from '@/access'
import { revalidar } from '@/hooks/revalidar'
import { aSlug } from '@/lib/slug'

const editorDeCurso = lexicalEditor({
  features: () => [
    ParagraphFeature(),
    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3'] }),
    BoldFeature(),
    ItalicFeature(),
    LinkFeature({ enabledCollections: [] }),
    UnorderedListFeature(),
    OrderedListFeature(),
    FixedToolbarFeature(),
  ],
})

/**
 * El contenido de una lección no sale nunca por la API pública, salvo el de las lecciones
 * de muestra. A quien tiene matrícula se lo sirve la web tras comprobar su acceso.
 */
const contenidoDeLeccion: FieldAccess = ({ req, siblingData }) =>
  esPersonal(req.user) || siblingData?.muestra === true

export const Cursos: CollectionConfig = {
  slug: 'cursos',
  typescript: { interface: 'Curso' },
  labels: {
    singular: 'Curso',
    plural: 'Cursos',
  },
  admin: {
    hideAPIURL: true,
    group: 'Cursos',
    useAsTitle: 'titulo',
    defaultColumns: ['titulo', 'precio', 'cerrado', '_status'],
    description:
      'Cursos grabados de compra única. Arrastra las filas para cambiar el orden en la web.',
    preview: (doc) =>
      typeof doc.slug === 'string' ? `/vista-previa?curso=${encodeURIComponent(doc.slug)}` : null,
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
  hooks: {
    ...revalidar('cursos'),
    beforeDelete: [
      // Un curso con matrículas no se borra: dejaría a quien lo compró sin acceso.
      async ({ id, req }) => {
        const { totalDocs } = await req.payload.count({
          collection: 'matriculas',
          where: { curso: { equals: id } },
          req,
        })

        if (totalDocs) {
          throw new APIError(
            'Este curso tiene matrículas y no se puede borrar. Para dejar de venderlo, marca «Venta cerrada».',
            400,
            undefined,
            true,
          )
        }
      },
    ],
  },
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
          'Final de la dirección del curso: /cursos/… Si se deja vacío se crea a partir del título. Cambiarlo rompe los enlaces que ya existan.',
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
      name: 'precio',
      label: 'Precio (€)',
      type: 'number',
      required: true,
      min: 1,
      max: 10000,
      admin: {
        position: 'sidebar',
        step: 1,
        description: 'Precio final en euros, con IVA incluido.',
      },
    },
    {
      name: 'cerrado',
      label: 'Venta cerrada',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description:
          'El curso sigue visible y quien lo compró mantiene su acceso, pero ya no se puede comprar.',
      },
    },
    {
      name: 'portada',
      label: 'Imagen',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Opcional. Se muestra en el catálogo y en la página del curso.' },
    },
    {
      name: 'resumen',
      label: 'Resumen',
      type: 'textarea',
      required: true,
      maxLength: 400,
      admin: {
        description: 'Una o dos frases para el catálogo y para compartir la página.',
      },
    },
    {
      name: 'descripcion',
      label: 'Presentación del curso',
      type: 'richText',
      editor: editorDeCurso,
      admin: {
        description: 'Qué se aprende, a quién va dirigido, cómo funciona. Es público.',
      },
    },
    {
      name: 'modulos',
      label: 'Programa',
      labels: { singular: 'Módulo', plural: 'Módulos' },
      type: 'array',
      admin: {
        initCollapsed: true,
        description:
          'El programa es público: se ven los títulos de módulos y lecciones. El contenido de cada lección solo lo ve quien ha comprado el curso.',
      },
      fields: [
        {
          name: 'titulo',
          label: 'Título del módulo',
          type: 'text',
          required: true,
          maxLength: 200,
        },
        {
          name: 'lecciones',
          label: 'Lecciones',
          labels: { singular: 'Lección', plural: 'Lecciones' },
          type: 'array',
          admin: { initCollapsed: true },
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'titulo',
                  label: 'Título de la lección',
                  type: 'text',
                  required: true,
                  maxLength: 200,
                },
                {
                  name: 'duracion',
                  label: 'Duración',
                  type: 'text',
                  maxLength: 20,
                  admin: { description: 'Opcional. Por ejemplo: 12 min.', width: '30%' },
                },
              ],
            },
            {
              name: 'muestra',
              label: 'Lección de muestra',
              type: 'checkbox',
              defaultValue: false,
              admin: {
                description: 'Abierta para cualquiera, sin comprar el curso.',
              },
            },
            {
              name: 'video',
              label: 'Vídeo',
              type: 'text',
              maxLength: 80,
              access: { read: contenidoDeLeccion },
              admin: {
                description:
                  'Identificador del vídeo en Bunny Stream (el «Video ID» que aparece en su panel).',
              },
            },
            {
              name: 'texto',
              label: 'Texto de la lección',
              type: 'richText',
              editor: editorDeCurso,
              access: { read: contenidoDeLeccion },
            },
            {
              name: 'pdf',
              label: 'PDF adjunto',
              type: 'upload',
              relationTo: 'documentos',
              access: { read: contenidoDeLeccion },
            },
          ],
        },
      ],
    },
  ],
}

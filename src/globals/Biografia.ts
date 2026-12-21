import {
  BoldFeature,
  FixedToolbarFeature,
  ItalicFeature,
  lexicalEditor,
  LinkFeature,
  ParagraphFeature,
} from '@payloadcms/richtext-lexical'
import type { GlobalConfig, Validate } from 'payload'

import { cualquiera, personal } from '@/access'
import { biografiaInicial, presentacionInicial, tieneTexto } from '@/content/biografia'
import { revalidarGlobal } from '@/hooks/revalidar'

// Párrafos, negrita, cursiva y enlaces: lo que necesita una biografía, sin títulos ni listas.
const editorDeBiografia = lexicalEditor({
  features: () => [
    ParagraphFeature(),
    BoldFeature(),
    ItalicFeature(),
    LinkFeature({ enabledCollections: [] }),
    FixedToolbarFeature(),
  ],
})

const noVacio: Validate = (valor) =>
  tieneTexto(valor) || 'Escribe al menos un párrafo: la web no puede quedarse sin este texto.'

export const Biografia: GlobalConfig = {
  slug: 'biografia',
  label: 'Biografía',
  admin: {
    group: 'Contenido',
    hideAPIURL: true,
    description:
      'Los textos sobre Marta que se ven en la web. Los cambios aparecen nada más guardar.',
  },
  access: {
    read: cualquiera,
    update: personal,
  },
  hooks: revalidarGlobal('biografia'),
  fields: [
    {
      name: 'presentacion',
      label: 'Presentación de la portada',
      type: 'richText',
      editor: editorDeBiografia,
      required: true,
      defaultValue: () => presentacionInicial,
      validate: noVacio,
      admin: {
        description:
          'El texto breve junto a la foto, lo primero que se ve al entrar en la web. El primer párrafo sale en letra algo más grande.',
      },
    },
    {
      name: 'completa',
      label: 'Biografía completa',
      type: 'richText',
      editor: editorDeBiografia,
      required: true,
      defaultValue: () => biografiaInicial,
      validate: noVacio,
      admin: {
        description: 'El texto de la página «Sobre mí».',
      },
    },
  ],
}

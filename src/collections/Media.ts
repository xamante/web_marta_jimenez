import type { CollectionConfig } from 'payload'

import { cualquiera, personal } from '@/access'
import { revalidar } from '@/hooks/revalidar'
import { carpetaDeArchivos } from '@/lib/almacen'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: {
    singular: 'Imagen',
    plural: 'Imágenes',
  },
  admin: {
    hideAPIURL: true,
    group: 'Contenido',
    description: 'Cubiertas y fotografías que usa la web.',
  },
  access: {
    read: cualquiera,
    create: personal,
    update: personal,
    delete: personal,
  },
  // Una cubierta puede aparecer en libros y traducciones.
  hooks: revalidar('libros', 'traducciones'),
  fields: [
    {
      name: 'alt',
      label: 'Descripción de la imagen',
      type: 'text',
      maxLength: 200,
      admin: {
        description:
          'Opcional. La leen los lectores de pantalla. En las cubiertas no hace falta: la web usa el título del libro.',
      },
    },
  ],
  upload: {
    mimeTypes: ['image/*'],
    staticDir: carpetaDeArchivos('media'),
  },
}

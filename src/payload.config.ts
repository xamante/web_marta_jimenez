import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { es } from '@payloadcms/translations/languages/es'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Colaboraciones } from './collections/Colaboraciones'
import { Eventos } from './collections/Eventos'
import { Libros } from './collections/Libros'
import { Media } from './collections/Media'
import { Mensajes } from './collections/Mensajes'
import { Traducciones } from './collections/Traducciones'
import { Users } from './collections/Users'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' · Marta Jiménez Serrano',
    },
    // Sin Gravatar: el panel no envía a terceros ningún dato de quien lo usa.
    avatar: 'default',
    dateFormat: "d 'de' MMMM 'de' yyyy, HH:mm",
    components: {
      beforeDashboard: ['@/components/panel/Bienvenida#Bienvenida'],
    },
  },
  // El panel de administración se muestra en español.
  i18n: {
    fallbackLanguage: 'es',
    supportedLanguages: { es },
  },
  collections: [Eventos, Libros, Traducciones, Colaboraciones, Media, Mensajes, Users],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [],
})

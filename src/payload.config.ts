import { postgresAdapter } from '@payloadcms/db-postgres'
import { resendAdapter } from '@payloadcms/email-resend'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { es } from '@payloadcms/translations/languages/es'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Alumnos } from './collections/Alumnos'
import { Colaboraciones } from './collections/Colaboraciones'
import { Cursos } from './collections/Cursos'
import { Documentos } from './collections/Documentos'
import { Eventos } from './collections/Eventos'
import { Libros } from './collections/Libros'
import { Matriculas } from './collections/Matriculas'
import { Media } from './collections/Media'
import { Mensajes } from './collections/Mensajes'
import { Traducciones } from './collections/Traducciones'
import { Users } from './collections/Users'
import { Biografia } from './globals/Biografia'
import { almacenPersistente } from './lib/almacen'
import { migrations } from './migrations'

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
  collections: [
    Eventos,
    Libros,
    Traducciones,
    Colaboraciones,
    Media,
    Cursos,
    Matriculas,
    Alumnos,
    Documentos,
    Mensajes,
    Users,
  ],
  globals: [Biografia],
  // Con clave de Resend los correos se envían; sin ella, se escriben en la consola del servidor.
  email: process.env.RESEND_API_KEY
    ? resendAdapter({
        apiKey: process.env.RESEND_API_KEY,
        defaultFromAddress: process.env.EMAIL_FROM || 'cursos@martajimenezserrano.com',
        defaultFromName: 'Marta Jiménez Serrano',
      })
    : undefined,
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    migrationDir: path.resolve(dirname, 'migrations'),
    // En producción, las migraciones pendientes se aplican al arrancar.
    prodMigrations: migrations,
  }),
  sharp,
  plugins: [],
  /**
   * Arranque en producción:
   * - Con la base de datos recién creada (sin cuentas del panel ni libros) se carga el
   *   contenido inicial. Después no vuelve a cargarse, aunque se vacíe una sección.
   * - Si falta en el disco el archivo de alguna cubierta inicial, se repone.
   */
  onInit: async (payload) => {
    if (process.env.NODE_ENV !== 'production') return

    if (!almacenPersistente()) {
      payload.logger.warn(
        'ALMACEN_DIR no está configurado: las imágenes y los PDFs que se suban se perderán en el próximo despliegue.',
      )
    }

    try {
      const [cuentas, libros] = await Promise.all([
        payload.count({ collection: 'users' }),
        payload.count({ collection: 'libros' }),
      ])

      if (!cuentas.totalDocs && !libros.totalDocs) {
        const { cargarContenidoInicial } = await import('./seed/cargar')

        await cargarContenidoInicial(payload)
      }
    } catch (error) {
      payload.logger.error({ err: error }, 'No se pudo cargar el contenido inicial.')
    }

    try {
      const { reponerPortadasIniciales } = await import('./seed/restaurar')

      await reponerPortadasIniciales(payload)
    } catch (error) {
      payload.logger.error({ err: error }, 'No se pudieron reponer las cubiertas iniciales.')
    }
  },
})

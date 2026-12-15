import config from '@payload-config'
import { getPayload } from 'payload'

export const dynamic = 'force-dynamic'

/**
 * Comprobación de salud para el alojamiento: responde 200 cuando la web arranca y llega
 * a la base de datos. La primera llamada tras un despliegue aplica las migraciones
 * pendientes, así que el tráfico no cambia a la versión nueva hasta que están hechas.
 */
export async function GET() {
  try {
    const payload = await getPayload({ config })

    await payload.count({ collection: 'users' })

    return Response.json({ estado: 'ok' }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    console.error('La comprobación de salud ha fallado', error)

    return Response.json({ estado: 'error' }, { status: 503 })
  }
}

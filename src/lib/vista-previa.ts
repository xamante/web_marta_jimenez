import config from '@payload-config'
import { draftMode, headers } from 'next/headers'
import { getPayload } from 'payload'

import { esPersonal } from '@/access'

/**
 * Indica si la visita está en vista previa: modo borrador activo y sesión de personal en el panel.
 * La sesión se comprueba de nuevo para que el modo borrador no sobreviva al cierre de sesión.
 */
export async function enVistaPrevia() {
  const { isEnabled } = await draftMode()

  if (!isEnabled) return false

  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })

  return esPersonal(user)
}

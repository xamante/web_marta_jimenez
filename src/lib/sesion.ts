import config from '@payload-config'
import { headers } from 'next/headers'
import { getPayload } from 'payload'
import { cache } from 'react'

import { esAlumno, esPersonal } from '@/access'
import type { Alumno } from '@/payload-types'

export type Sesion = { tipo: 'alumno'; alumno: Alumno } | { tipo: 'personal' } | { tipo: 'ninguna' }

/**
 * Quién visita la web: alguien del alumnado, el personal del panel o nadie.
 * Se resuelve una vez por petición.
 */
export const obtenerSesion = cache(async (): Promise<Sesion> => {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })

  if (esAlumno(user) && user?.collection === 'alumnos') return { tipo: 'alumno', alumno: user }
  if (esPersonal(user)) return { tipo: 'personal' }

  return { tipo: 'ninguna' }
})

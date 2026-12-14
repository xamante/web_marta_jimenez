import config from '@payload-config'
import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'

import { esPersonal } from '@/access'

const SLUG = /^[a-z0-9-]+$/

/**
 * Vista previa de un libro o un curso desde el panel: activa el modo borrador y lleva a
 * su página. Solo para el personal del panel.
 */
export async function GET(request: Request) {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: request.headers })

  if (!esPersonal(user)) {
    return new Response('Inicia sesión en el panel para ver la vista previa.', { status: 401 })
  }

  const parametros = new URL(request.url).searchParams
  const libro = parametros.get('libro')
  const curso = parametros.get('curso')
  const destino =
    libro && SLUG.test(libro)
      ? `/libros/${libro}`
      : curso && SLUG.test(curso)
        ? `/cursos/${curso}`
        : undefined

  if (!destino) return new Response('Falta indicar el libro o el curso.', { status: 400 })

  const modoBorrador = await draftMode()
  modoBorrador.enable()

  redirect(destino)
}

import config from '@payload-config'
import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'

/**
 * Vista previa de un libro desde el panel: activa el modo borrador y lleva a su ficha.
 * Solo para quien tiene sesión en el panel.
 */
export async function GET(request: Request) {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: request.headers })

  if (!user) {
    return new Response('Inicia sesión en el panel para ver la vista previa.', { status: 401 })
  }

  const slug = new URL(request.url).searchParams.get('libro')

  if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
    return new Response('Falta indicar el libro.', { status: 400 })
  }

  const modoBorrador = await draftMode()
  modoBorrador.enable()

  redirect(`/libros/${slug}`)
}

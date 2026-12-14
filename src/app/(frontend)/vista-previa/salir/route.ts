import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

/** Sale de la vista previa y vuelve a la web tal como la ve el público. */
export async function GET(request: Request) {
  const modoBorrador = await draftMode()
  modoBorrador.disable()

  const slug = new URL(request.url).searchParams.get('libro')

  redirect(slug && /^[a-z0-9-]+$/.test(slug) ? `/libros/${slug}` : '/libros')
}

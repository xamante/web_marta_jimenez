import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

const SLUG = /^[a-z0-9-]+$/

/** Sale de la vista previa y vuelve a la web tal como la ve el público. */
export async function GET(request: Request) {
  const modoBorrador = await draftMode()
  modoBorrador.disable()

  const parametros = new URL(request.url).searchParams
  const libro = parametros.get('libro')
  const curso = parametros.get('curso')

  if (curso && SLUG.test(curso)) redirect(`/cursos/${curso}`)

  redirect(libro && SLUG.test(libro) ? `/libros/${libro}` : '/libros')
}

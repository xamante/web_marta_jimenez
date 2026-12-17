import type { MetadataRoute } from 'next'

import { legal } from '@/content/legal'
import { textosAlojados } from '@/content/textos'
import { obtenerCursos } from '@/lib/cursos'
import { obtenerLibros } from '@/lib/datos'
import { urlSitio } from '@/lib/sitio'

// Los libros salen del panel, así que el mapa se genera en cada visita (con caché).
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [libros, cursos] = await Promise.all([obtenerLibros(), obtenerCursos()])

  const secciones = [
    '',
    '/libros',
    '/agenda',
    '/cursos',
    '/textos',
    '/television-y-radio',
    '/sobre-mi',
  ]

  // Los textos legales entran en el mapa cuando dejan de ser un borrador.
  if (legal.revisado) secciones.push('/aviso-legal', '/privacidad', '/condiciones')

  return [
    ...secciones.map((ruta) => ({ url: `${urlSitio}${ruta}` })),
    ...libros.map((libro) => ({ url: `${urlSitio}/libros/${libro.slug}` })),
    ...textosAlojados.map((texto) => ({ url: `${urlSitio}${texto.url}` })),
    ...cursos.map((curso) => ({ url: `${urlSitio}/cursos/${curso.slug}` })),
  ]
}

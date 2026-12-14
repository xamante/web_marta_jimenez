import type { MetadataRoute } from 'next'

import { libros } from '@/content/libros'
import { textosAlojados } from '@/content/textos'
import { urlSitio } from '@/lib/sitio'

export default function sitemap(): MetadataRoute.Sitemap {
  const secciones = ['', '/libros', '/agenda', '/cursos', '/textos', '/charlas', '/sobre-mi']

  return [
    ...secciones.map((ruta) => ({ url: `${urlSitio}${ruta}` })),
    ...libros.map((libro) => ({ url: `${urlSitio}/libros/${libro.slug}` })),
    ...textosAlojados.map((texto) => ({ url: `${urlSitio}${texto.url}` })),
  ]
}

import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

import { zonaPorDefecto } from '@/collections/Eventos'
import { biografiaInicial, presentacionInicial, tieneTexto } from '@/content/biografia'
import type * as Panel from '@/payload-types'

import type { Colaboracion, Evento, Imagen, Libro, Traduccion } from './tipos'

/**
 * Lectura del contenido del panel para la web pública.
 *
 * Las consultas se guardan en caché con una etiqueta por colección. Al guardar en el panel,
 * los hooks de `src/hooks/revalidar.ts` caducan esa etiqueta y la siguiente visita ya ve
 * el cambio.
 */

const panel = () => getPayload({ config })

const texto = (valor: null | string | undefined) => valor?.trim() || undefined

function aImagen(media: null | number | Panel.Media | undefined): Imagen | undefined {
  if (!media || typeof media !== 'object' || !media.url) return undefined

  return { src: media.url, ancho: media.width ?? 886, alto: media.height ?? 1400 }
}

function aLibro(doc: Panel.Libro): Libro {
  const cita = texto(doc.cita?.texto)
  const video = texto(doc.presentacion?.url)

  return {
    slug: doc.slug ?? String(doc.id),
    titulo: doc.titulo,
    genero: texto(doc.genero),
    editorial: texto(doc.editorial),
    anio: doc.anio ?? undefined,
    portada: aImagen(doc.portada),
    entradilla: texto(doc.entradilla),
    cita: cita ? { texto: cita, autor: texto(doc.cita?.autor) } : undefined,
    premios: (doc.premios ?? []).map((fila) => fila.premio),
    sinopsis: doc.sinopsis as Libro['sinopsis'],
    enlaces: (doc.enlaces ?? []).map(({ etiqueta, url }) => ({ etiqueta, url })),
    presentacion: video ? { texto: texto(doc.presentacion?.texto), url: video } : undefined,
  }
}

/** Libros publicados, en el orden que tienen en el panel. */
export const obtenerLibros = unstable_cache(
  async (): Promise<Libro[]> => {
    const { docs } = await (
      await panel()
    ).find({
      collection: 'libros',
      where: { _status: { equals: 'published' } },
      sort: '_order',
      depth: 1,
      pagination: false,
    })

    return docs.map(aLibro)
  },
  ['libros'],
  { tags: ['libros'] },
)

export async function obtenerLibro(slug: string): Promise<Libro | undefined> {
  return (await obtenerLibros()).find((libro) => libro.slug === slug)
}

/** Última versión guardada de un libro, publicada o no. Solo para la vista previa. */
export async function obtenerBorradorDeLibro(slug: string): Promise<Libro | undefined> {
  const { docs } = await (
    await panel()
  ).find({
    collection: 'libros',
    where: { slug: { equals: slug } },
    draft: true,
    depth: 1,
    limit: 1,
  })

  return docs[0] ? aLibro(docs[0]) : undefined
}

export const obtenerTraducciones = unstable_cache(
  async (): Promise<Traduccion[]> => {
    const { docs } = await (
      await panel()
    ).find({ collection: 'traducciones', sort: '_order', depth: 1, pagination: false })

    return docs.map((doc) => {
      const original = typeof doc.libro === 'object' ? doc.libro : undefined

      return {
        titulo: doc.titulo,
        idioma: doc.idioma,
        editorial: texto(doc.editorial),
        slugOriginal: original?._status === 'published' ? (original.slug ?? undefined) : undefined,
        portada: aImagen(doc.portada),
        url: texto(doc.url),
      }
    })
  },
  ['traducciones'],
  { tags: ['traducciones'] },
)

export const obtenerColaboraciones = unstable_cache(
  async (): Promise<Colaboracion[]> => {
    const { docs } = await (
      await panel()
    ).find({ collection: 'colaboraciones', sort: '-anio', depth: 0, pagination: false })

    return docs.map((doc) => ({
      titulo: doc.titulo,
      editorial: texto(doc.editorial),
      anio: doc.anio,
      descripcion: texto(doc.descripcion),
      url: texto(doc.url),
    }))
  },
  ['colaboraciones'],
  { tags: ['colaboraciones'] },
)

const obtenerEventos = unstable_cache(
  async (): Promise<Evento[]> => {
    const { docs } = await (
      await panel()
    ).find({ collection: 'eventos', sort: 'fecha', depth: 0, pagination: false })

    return docs.map((doc) => ({
      fecha: doc.fecha,
      zona: doc.fecha_tz ?? zonaPorDefecto,
      titulo: doc.titulo,
      ciudad: doc.ciudad,
      lugar: doc.lugar,
      enlace: texto(doc.enlace),
    }))
  },
  ['eventos'],
  { tags: ['eventos'] },
)

/**
 * Próximos eventos, del más cercano al más lejano. El corte se calcula en cada visita,
 * así que un evento deja de verse solo cuando pasa su fecha.
 */
export async function obtenerAgenda(ahora = new Date()) {
  const eventos = await obtenerEventos()
  const instante = ahora.toISOString()

  return eventos.filter((evento) => evento.fecha >= instante)
}

/**
 * Textos de la biografía. Mientras no se hayan guardado en el panel, la web usa el texto
 * de partida, que es el mismo que el panel propone al abrir «Biografía».
 */
export const obtenerBiografia = unstable_cache(
  async () => {
    const doc = await (await panel()).findGlobal({ slug: 'biografia', depth: 0 })

    return {
      presentacion: tieneTexto(doc.presentacion) ? doc.presentacion : presentacionInicial,
      completa: tieneTexto(doc.completa) ? doc.completa : biografiaInicial,
    }
  },
  ['biografia'],
  { tags: ['biografia'] },
)

import config from '@payload-config'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

import type * as Panel from '@/payload-types'

import type { Sesion } from './sesion'
import type { Imagen } from './tipos'

/**
 * Lectura de los cursos para la web.
 *
 * El catálogo y el programa son públicos y se guardan en caché. El contenido de las
 * lecciones se lee aparte y solo se entrega después de comprobar el acceso.
 */

export type LeccionDelPrograma = {
  id: string
  titulo: string
  duracion?: string
  muestra: boolean
}

export type Curso = {
  id: number
  slug: string
  titulo: string
  resumen: string
  precio: number
  cerrado: boolean
  portada?: Imagen
  descripcion?: SerializedEditorState
  modulos: { titulo: string; lecciones: LeccionDelPrograma[] }[]
}

export type Leccion = LeccionDelPrograma & {
  modulo: string
  video?: string
  texto?: SerializedEditorState
  pdf?: { url: string; nombre: string }
  anterior?: LeccionDelPrograma
  siguiente?: LeccionDelPrograma
}

const panel = () => getPayload({ config })

function aCurso(doc: Panel.Curso): Curso {
  const portada =
    doc.portada && typeof doc.portada === 'object' && doc.portada.url
      ? {
          src: doc.portada.url,
          ancho: doc.portada.width ?? 1200,
          alto: doc.portada.height ?? 800,
        }
      : undefined

  return {
    id: doc.id,
    slug: doc.slug ?? String(doc.id),
    titulo: doc.titulo,
    resumen: doc.resumen ?? '',
    precio: doc.precio ?? 0,
    cerrado: Boolean(doc.cerrado),
    portada,
    descripcion: doc.descripcion as Curso['descripcion'],
    modulos: (doc.modulos ?? []).map((modulo) => ({
      titulo: modulo.titulo,
      lecciones: (modulo.lecciones ?? []).map((leccion) => ({
        id: leccion.id ?? '',
        titulo: leccion.titulo,
        duracion: leccion.duracion?.trim() || undefined,
        muestra: Boolean(leccion.muestra),
      })),
    })),
  }
}

/** Cursos publicados, en el orden del panel. Solo datos públicos. */
export const obtenerCursos = unstable_cache(
  async (): Promise<Curso[]> => {
    const { docs } = await (
      await panel()
    ).find({
      collection: 'cursos',
      where: { _status: { equals: 'published' } },
      sort: '_order',
      depth: 1,
      pagination: false,
    })

    return docs.map(aCurso)
  },
  ['cursos'],
  { tags: ['cursos'] },
)

export async function obtenerCurso(slug: string): Promise<Curso | undefined> {
  return (await obtenerCursos()).find((curso) => curso.slug === slug)
}

/** Última versión guardada de un curso, publicada o no. Solo para la vista previa. */
async function obtenerDocumentoDeCurso(slug: string, borrador: boolean) {
  const { docs } = await (
    await panel()
  ).find({
    collection: 'cursos',
    where: borrador
      ? { slug: { equals: slug } }
      : { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
    draft: borrador,
    depth: 1,
    limit: 1,
  })

  return docs[0]
}

export async function obtenerBorradorDeCurso(slug: string): Promise<Curso | undefined> {
  const doc = await obtenerDocumentoDeCurso(slug, true)

  return doc ? aCurso(doc) : undefined
}

/**
 * Contenido completo de una lección. Quien llama debe haber comprobado antes el acceso
 * con `puedeVerLeccion`.
 */
export async function obtenerLeccion(
  slug: string,
  idLeccion: string,
  { borrador = false } = {},
): Promise<Leccion | undefined> {
  const doc = await obtenerDocumentoDeCurso(slug, borrador)

  if (!doc) return undefined

  const lista = (doc.modulos ?? []).flatMap((modulo) =>
    (modulo.lecciones ?? []).map((leccion) => ({ modulo: modulo.titulo, leccion })),
  )
  const posicion = lista.findIndex(({ leccion }) => leccion.id === idLeccion)

  if (posicion < 0) return undefined

  const { modulo, leccion } = lista[posicion]
  const resumir = (fila?: (typeof lista)[number]): LeccionDelPrograma | undefined =>
    fila
      ? {
          id: fila.leccion.id ?? '',
          titulo: fila.leccion.titulo,
          duracion: fila.leccion.duracion?.trim() || undefined,
          muestra: Boolean(fila.leccion.muestra),
        }
      : undefined
  const pdf = leccion.pdf && typeof leccion.pdf === 'object' ? leccion.pdf : undefined

  return {
    ...resumir(lista[posicion])!,
    modulo,
    video: leccion.video?.trim() || undefined,
    texto: leccion.texto as Leccion['texto'],
    pdf: pdf?.url ? { url: pdf.url, nombre: pdf.filename ?? 'documento.pdf' } : undefined,
    anterior: resumir(lista[posicion - 1]),
    siguiente: resumir(lista[posicion + 1]),
  }
}

/** Cursos en los que una persona tiene matrícula activa. */
export async function cursosConAcceso(idAlumno: number): Promise<number[]> {
  const { docs } = await (
    await panel()
  ).find({
    collection: 'matriculas',
    where: { and: [{ alumno: { equals: idAlumno } }, { estado: { equals: 'activa' } }] },
    depth: 0,
    pagination: false,
  })

  return docs.map((matricula) =>
    typeof matricula.curso === 'object' ? matricula.curso.id : matricula.curso,
  )
}

/** El personal entra en todos los cursos; el alumnado, en los que tiene matrícula activa. */
export async function tieneAcceso(sesion: Sesion, idCurso: number): Promise<boolean> {
  if (sesion.tipo === 'personal') return true
  if (sesion.tipo !== 'alumno') return false

  return (await cursosConAcceso(sesion.alumno.id)).includes(idCurso)
}

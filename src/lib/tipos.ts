import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

/** Formas en que la web consume el contenido del panel. */

export type Imagen = { src: string; ancho: number; alto: number }

export type Libro = {
  slug: string
  titulo: string
  genero?: string
  // Un borrador puede no tener aún editorial, año o cubierta; al publicar son obligatorios.
  editorial?: string
  anio?: number
  portada?: Imagen
  entradilla?: string
  cita?: { texto: string; autor?: string }
  premios: string[]
  sinopsis?: SerializedEditorState
  enlaces: { etiqueta: string; url: string }[]
  /** Vídeo de la presentación del libro. */
  presentacion?: { texto?: string; url: string }
}

/** Antologías y libros colectivos en los que participa. */
export type Colaboracion = {
  titulo: string
  editorial?: string
  anio: number
  descripcion?: string
  url?: string
}

export type Traduccion = {
  titulo: string
  idioma: string
  editorial?: string
  /** Dirección de la ficha del libro original, cuando está indicado. */
  slugOriginal?: string
  portada?: Imagen
  url?: string
}

export type Evento = {
  /** Fecha y hora en formato ISO 8601. */
  fecha: string
  /** Zona horaria del lugar donde se celebra. */
  zona: string
  titulo: string
  ciudad: string
  lugar: string
  enlace?: string
}

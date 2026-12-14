import { createHash } from 'node:crypto'

/**
 * Vídeo en Bunny Stream con «Embed view token authentication»: el reproductor solo carga
 * con una firma que caduca, así que la dirección de un vídeo no sirve fuera de la web.
 *
 * Firma: SHA256 en hexadecimal de (clave + identificador del vídeo + caducidad en segundos).
 */
const DURACION_FIRMA = 60 * 60 // una hora, de sobra para abrir la lección

export function videoConfigurado() {
  return Boolean(process.env.BUNNY_STREAM_LIBRARY_ID && process.env.BUNNY_STREAM_TOKEN_KEY)
}

export function firmarVideo(clave: string, video: string, caduca: number) {
  return createHash('sha256').update(`${clave}${video}${caduca}`).digest('hex')
}

/** Dirección firmada del reproductor, o `undefined` si Bunny no está configurado. */
export function urlDeVideo(video: string, ahora = Date.now()): string | undefined {
  const biblioteca = process.env.BUNNY_STREAM_LIBRARY_ID
  const clave = process.env.BUNNY_STREAM_TOKEN_KEY
  const id = video.trim()

  // El identificador de Bunny es un UUID; se descarta cualquier otra cosa.
  if (!biblioteca || !clave || !/^[0-9a-f-]{8,64}$/i.test(id)) return undefined

  const caduca = Math.floor(ahora / 1000) + DURACION_FIRMA
  const firma = firmarVideo(clave, id, caduca)

  return `https://player.mediadelivery.net/embed/${encodeURIComponent(biblioteca)}/${id}?token=${firma}&expires=${caduca}`
}

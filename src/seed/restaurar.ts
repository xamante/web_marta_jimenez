import { copyFile, mkdir, readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import type { Payload } from 'payload'

import { carpetaDeArchivos } from '@/lib/almacen'

const carpetaPortadas = path.resolve(process.cwd(), 'src/seed/portadas')

const existe = (ruta: string) =>
  stat(ruta).then(
    () => true,
    () => false,
  )

/**
 * Repone las cubiertas iniciales cuyo archivo ha desaparecido del almacenamiento (por
 * ejemplo, tras un despliegue sin disco persistente). Solo toca las imágenes que siguen
 * registradas en el panel y cuyo archivo falta: nunca pisa una imagen que exista.
 */
export async function reponerPortadasIniciales(payload: Payload) {
  const iniciales = new Set(await readdir(carpetaPortadas).catch(() => [] as string[]))

  if (!iniciales.size) return

  const { docs } = await payload.find({
    collection: 'media',
    where: { filename: { in: [...iniciales] } },
    depth: 0,
    pagination: false,
  })
  const destino = carpetaDeArchivos('media')
  const repuestas: string[] = []

  for (const { filename } of docs) {
    if (!filename || !iniciales.has(filename)) continue

    const archivo = path.join(destino, filename)

    if (await existe(archivo)) continue

    await mkdir(destino, { recursive: true })
    await copyFile(path.join(carpetaPortadas, filename), archivo)
    repuestas.push(filename)
  }

  if (repuestas.length) {
    payload.logger.warn(
      `Faltaban ${repuestas.length} cubiertas iniciales en el almacenamiento y se han repuesto: ${repuestas.join(', ')}.`,
    )
  }
}

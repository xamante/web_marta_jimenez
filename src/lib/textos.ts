import { readFile } from 'node:fs/promises'
import path from 'node:path'

import { buscarTexto } from '@/content/textos'

const carpeta = path.join(process.cwd(), 'src/content/textos')

/**
 * Lee el cuerpo de un texto alojado y lo devuelve separado en párrafos.
 * Solo acepta los slugs declarados en `src/content/textos.ts`.
 */
export async function leerParrafos(slug: string): Promise<string[]> {
  if (!buscarTexto(slug)) return []

  const contenido = await readFile(path.join(carpeta, `${slug}.md`), 'utf8')

  return contenido
    .split(/\n\s*\n/)
    .map((parrafo) => parrafo.trim())
    .filter(Boolean)
}

/** Quita las marcas de cursiva, para descripciones y metadatos. */
export function sinMarcas(parrafo: string) {
  return parrafo.replaceAll('*', '')
}

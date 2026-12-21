import { revalidateTag } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'

/**
 * Al guardar o borrar en el panel, caduca los datos en caché de la web para que el cambio
 * se vea en la siguiente visita. Los scripts que no pasan por la web (la carga inicial)
 * lo desactivan con `context.sinRevalidar`.
 */
export function revalidar(...etiquetas: string[]) {
  const caducar = (sinRevalidar: unknown) => {
    if (sinRevalidar) return

    for (const etiqueta of etiquetas) {
      revalidateTag(etiqueta, { expire: 0 })
    }
  }

  const afterChange: CollectionAfterChangeHook = ({ doc, req }) => {
    caducar(req.context.sinRevalidar)

    return doc
  }

  const afterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
    caducar(req.context.sinRevalidar)

    return doc
  }

  return { afterChange: [afterChange], afterDelete: [afterDelete] }
}

/** Lo mismo para los textos sueltos del panel (globales), que se guardan pero no se borran. */
export function revalidarGlobal(...etiquetas: string[]) {
  const afterChange: GlobalAfterChangeHook = ({ doc, req }) => {
    if (!req.context.sinRevalidar) {
      for (const etiqueta of etiquetas) {
        revalidateTag(etiqueta, { expire: 0 })
      }
    }

    return doc
  }

  return { afterChange: [afterChange] }
}

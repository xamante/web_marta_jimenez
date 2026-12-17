import path from 'path'

/**
 * Carpeta donde se guardan los archivos subidos desde el panel (imágenes y PDFs).
 *
 * En local es la raíz del proyecto. En producción, `ALMACEN_DIR` apunta a un volumen
 * persistente: sin él, los archivos se pierden en cada despliegue.
 */
export function carpetaDeArchivos(nombre: string) {
  return path.resolve(process.env.ALMACEN_DIR || process.cwd(), nombre)
}

/** En producción, los archivos solo sobreviven a un despliegue si `ALMACEN_DIR` está puesto. */
export function almacenPersistente() {
  return process.env.NODE_ENV !== 'production' || Boolean(process.env.ALMACEN_DIR?.trim())
}

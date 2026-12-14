/** Dirección pública de la web, sin barra final. */
export const urlSitio = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://martajimenezserrano.com'
).replace(/\/$/, '')

export const nombreSitio = 'Marta Jiménez Serrano'

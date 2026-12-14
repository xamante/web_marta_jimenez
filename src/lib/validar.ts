/** Validación de campos de enlace del panel: vacío o una dirección http(s) completa. */
export function validarEnlace(valor: unknown) {
  if (!valor) return true
  if (typeof valor !== 'string') return 'Escribe una dirección web.'

  try {
    const url = new URL(valor)

    if (url.protocol === 'http:' || url.protocol === 'https:') return true
  } catch {
    // Se informa abajo.
  }

  return 'Escribe la dirección completa, empezando por https://'
}

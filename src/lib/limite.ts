/**
 * Freno sencillo contra ráfagas: cuenta intentos por clave (acción y dirección de red)
 * en la memoria del servidor. Suficiente para una sola instancia.
 */
const intentos = new Map<string, number[]>()

export function superaElLimite(clave: string, maximo: number, ventanaMs: number): boolean {
  const ahora = Date.now()
  const recientes = (intentos.get(clave) ?? []).filter((momento) => ahora - momento < ventanaMs)

  if (recientes.length >= maximo) {
    intentos.set(clave, recientes)
    return true
  }

  recientes.push(ahora)
  intentos.set(clave, recientes)
  return false
}

/**
 * Dirección de red de quien hace la petición, para el freno de arriba. Se prefiere
 * `x-real-ip`, que pone el alojamiento, a `x-forwarded-for`, que puede traer valores
 * escritos por quien hace la petición.
 */
export function direccionDe(cabeceras: Headers) {
  return (
    cabeceras.get('x-real-ip')?.trim() ||
    cabeceras.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'desconocida'
  )
}

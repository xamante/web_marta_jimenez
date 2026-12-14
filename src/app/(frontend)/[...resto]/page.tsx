import { notFound } from 'next/navigation'

/**
 * Cualquier dirección que no exista en la web pública muestra la página
 * «no encontrada» con el diseño del sitio.
 */
export default function Resto() {
  notFound()
}

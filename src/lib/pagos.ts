import Stripe from 'stripe'

let cliente: Stripe | undefined

/** Cliente de Stripe, o `undefined` si aún no hay clave configurada. */
export function obtenerStripe(): Stripe | undefined {
  const clave = process.env.STRIPE_SECRET_KEY

  if (!clave) return undefined

  cliente ??= new Stripe(clave)

  return cliente
}

export function pagosConfigurados() {
  return Boolean(process.env.STRIPE_SECRET_KEY && process.env.STRIPE_WEBHOOK_SECRET)
}

/** Stripe trabaja en céntimos. */
export const aCentimos = (euros: number) => Math.round(euros * 100)
export const aEuros = (centimos: number) => centimos / 100

const formato = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })
const formatoSinDecimales = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

/** «120 €» o «49,90 €». */
export function precioLegible(euros: number) {
  return (Number.isInteger(euros) ? formatoSinDecimales : formato).format(euros)
}

import type Stripe from 'stripe'

import { registrarCompra, retirarPorDevolucion } from '@/lib/matriculas'
import { obtenerStripe } from '@/lib/pagos'

/**
 * Avisos de Stripe. Solo se atienden los que llegan firmados con el secreto del webhook.
 * Eventos que hay que activar en Stripe: `checkout.session.completed`,
 * `checkout.session.async_payment_succeeded` y `charge.refunded`.
 */
export async function POST(request: Request) {
  const stripe = obtenerStripe()
  const secreto = process.env.STRIPE_WEBHOOK_SECRET

  if (!stripe || !secreto) {
    return new Response('Los pagos no están configurados.', { status: 503 })
  }

  const firma = request.headers.get('stripe-signature')
  const cuerpo = await request.text()
  let evento: Stripe.Event

  try {
    evento = await stripe.webhooks.constructEventAsync(cuerpo, firma ?? '', secreto)
  } catch {
    return new Response('Firma no válida.', { status: 400 })
  }

  let resultado: string = 'ignorado'

  switch (evento.type) {
    case 'checkout.session.completed':
    case 'checkout.session.async_payment_succeeded':
      resultado = await registrarCompra(evento.data.object)
      break
    case 'charge.refunded':
      resultado = await retirarPorDevolucion(evento.data.object)
      break
  }

  return Response.json({ recibido: true, resultado })
}

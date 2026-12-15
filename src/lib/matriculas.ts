import config from '@payload-config'
import { getPayload } from 'payload'
import type Stripe from 'stripe'

import { correoCompra } from './correos'
import { aEuros } from './pagos'

/**
 * Lo que hace el servidor cuando Stripe avisa de un pago o de una devolución.
 * Las dos funciones se pueden repetir sin efectos dobles: Stripe reenvía avisos.
 */

const idDe = (valor: null | string | { id: string } | undefined) =>
  typeof valor === 'string' ? valor : valor?.id

/** Pago completado: da acceso al curso y envía el correo de confirmación. */
export async function registrarCompra(sesion: Stripe.Checkout.Session) {
  if (sesion.payment_status !== 'paid') return 'sin-pagar' as const

  const idAlumno = Number(sesion.metadata?.alumno)
  const idCurso = Number(sesion.metadata?.curso)

  if (!Number.isInteger(idAlumno) || !Number.isInteger(idCurso)) return 'sin-datos' as const

  const payload = await getPayload({ config })

  const yaRegistrada = await payload.find({
    collection: 'matriculas',
    where: { stripeSesion: { equals: sesion.id } },
    depth: 0,
    limit: 1,
  })

  if (yaRegistrada.totalDocs) return 'repetida' as const

  const [alumno, curso] = await Promise.all([
    payload.findByID({ collection: 'alumnos', id: idAlumno, depth: 0, disableErrors: true }),
    payload.findByID({ collection: 'cursos', id: idCurso, depth: 0, disableErrors: true }),
  ])

  if (!alumno || !curso) {
    payload.logger.error(
      `Pago ${sesion.id} sin alumno o curso válidos (alumno ${idAlumno}, curso ${idCurso}).`,
    )

    return 'sin-datos' as const
  }

  const data = {
    estado: 'activa' as const,
    origen: 'compra' as const,
    importe: aEuros(sesion.amount_total ?? 0),
    pagadoEl: new Date().toISOString(),
    renunciaDesistimiento: sesion.metadata?.renuncia === 'si',
    stripeSesion: sesion.id,
    stripePago: idDe(sesion.payment_intent),
  }

  // Si ya había una matrícula (por ejemplo, retirada tras una devolución), se reactiva.
  const anterior = await payload.find({
    collection: 'matriculas',
    where: { and: [{ alumno: { equals: idAlumno } }, { curso: { equals: idCurso } }] },
    depth: 0,
    limit: 1,
  })

  if (anterior.docs[0]) {
    await payload.update({ collection: 'matriculas', id: anterior.docs[0].id, data })
  } else {
    await payload.create({
      collection: 'matriculas',
      data: { ...data, alumno: idAlumno, curso: idCurso },
    })
  }

  try {
    await payload.sendEmail({
      to: alumno.email,
      subject: correoCompra.asunto(curso.titulo),
      html: correoCompra.html({
        nombre: alumno.nombre,
        curso: curso.titulo,
        slug: curso.slug ?? String(curso.id),
      }),
    })
  } catch (error) {
    // El acceso ya está dado; un fallo del correo no debe hacer que Stripe reintente.
    payload.logger.error({ err: error }, `No se pudo enviar el correo de la compra ${sesion.id}.`)
  }

  return 'registrada' as const
}

/** Devolución completa: retira el acceso que dio ese pago. */
export async function retirarPorDevolucion(cargo: Stripe.Charge) {
  const pago = idDe(cargo.payment_intent)

  if (!cargo.refunded || !pago) return 'sin-cambios' as const

  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'matriculas',
    where: { stripePago: { equals: pago } },
    depth: 0,
    limit: 1,
  })

  if (!docs[0] || docs[0].estado === 'retirada') return 'sin-cambios' as const

  await payload.update({ collection: 'matriculas', id: docs[0].id, data: { estado: 'retirada' } })

  return 'retirada' as const
}

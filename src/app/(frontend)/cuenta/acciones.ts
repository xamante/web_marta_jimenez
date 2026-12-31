'use server'

import config from '@payload-config'
import { login, logout } from '@payloadcms/next/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload, LockedAuth, type Payload, UnverifiedEmail, ValidationError } from 'payload'

import { correoVerificacion } from '@/lib/correos'
import { obtenerCurso, tieneAcceso } from '@/lib/cursos'
import { direccionDe, superaElLimite } from '@/lib/limite'
import { aCentimos, obtenerStripe } from '@/lib/pagos'
import { obtenerSesion } from '@/lib/sesion'
import { urlSitio } from '@/lib/sitio'

export type EstadoFormulario = {
  estado: 'inicial' | 'hecho' | 'error'
  aviso?: string
  errores?: Record<string, string>
  valores?: Record<string, string>
}

const DIEZ_MINUTOS = 10 * 60 * 1000
const UNA_HORA = 60 * 60 * 1000
const CLAVE_MINIMA = 10

const texto = (datos: FormData, campo: string) => {
  const valor = datos.get(campo)

  return typeof valor === 'string' ? valor.trim() : ''
}

// La contraseña no se recorta: los espacios pueden ser parte de ella.
const clave = (datos: FormData, campo: string) => {
  const valor = datos.get(campo)

  return typeof valor === 'string' ? valor : ''
}

const correoValido = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254

function errorDeClave(valor: string): string | undefined {
  if (valor.length < CLAVE_MINIMA) return `Usa al menos ${CLAVE_MINIMA} caracteres.`
  if (valor.length > 200) return 'La contraseña es demasiado larga.'

  return undefined
}

/** Solo se redirige a direcciones de la propia web. */
function destinoSeguro(destino: string, porDefecto = '/cuenta') {
  return /^\/(?!\/)[\w\-/?=&.]*$/.test(destino) ? destino : porDefecto
}

async function frenar(accion: string, maximo: number, ventana: number) {
  return superaElLimite(`${accion}:${direccionDe(await headers())}`, maximo, ventana)
}

const DEMASIADOS = 'Demasiados intentos seguidos. Espera unos minutos y vuelve a probar.'

/**
 * Quien se registró y perdió el correo de confirmación lo recibe otra vez al repetir el
 * registro. La cuenta no cambia: se conserva el nombre y la contraseña del primer intento.
 */
async function reenviarVerificacion(payload: Payload, email: string) {
  try {
    const { docs } = await payload.find({
      collection: 'alumnos',
      where: { email: { equals: email } },
      depth: 0,
      limit: 1,
      showHiddenFields: true,
    })
    const cuenta = docs[0] as ((typeof docs)[number] & { _verificationToken?: string }) | undefined

    if (!cuenta || cuenta._verified || !cuenta._verificationToken) return

    await payload.sendEmail({
      to: cuenta.email,
      subject: correoVerificacion.asunto,
      html: correoVerificacion.html({ nombre: cuenta.nombre, token: cuenta._verificationToken }),
    })
  } catch (error) {
    console.error('No se pudo reenviar el correo de confirmación', error)
  }
}

export async function registrar(
  _anterior: EstadoFormulario,
  datos: FormData,
): Promise<EstadoFormulario> {
  const valores = { nombre: texto(datos, 'nombre'), email: texto(datos, 'email').toLowerCase() }
  const password = clave(datos, 'password')
  const errores: Record<string, string> = {}

  if (!valores.nombre) errores.nombre = 'Escribe tu nombre.'
  else if (valores.nombre.length > 120) errores.nombre = 'El nombre es demasiado largo.'
  if (!correoValido(valores.email)) errores.email = 'Escribe un correo electrónico válido.'

  const errorClave = errorDeClave(password)
  if (errorClave) errores.password = errorClave
  if (datos.get('privacidad') !== 'si') {
    errores.privacidad = 'Necesitamos tu consentimiento para crear la cuenta.'
  }

  if (Object.keys(errores).length) return { estado: 'error', errores, valores }
  if (await frenar('registro', 5, UNA_HORA)) return { estado: 'error', aviso: DEMASIADOS, valores }

  const payload = await getPayload({ config })

  try {
    await payload.create({ collection: 'alumnos', data: { ...valores, password } })
  } catch (error) {
    // Si el correo ya tiene cuenta se responde igual, para no revelar quién está registrado.
    if (error instanceof ValidationError) {
      await reenviarVerificacion(payload, valores.email)
    } else {
      console.error('No se pudo crear la cuenta', error)

      return {
        estado: 'error',
        aviso: 'No se ha podido crear la cuenta. Inténtalo de nuevo en unos minutos.',
        valores,
      }
    }
  }

  return {
    estado: 'hecho',
    aviso:
      'Te hemos enviado un correo para confirmar tu dirección. Ábrelo y pulsa el enlace para poder entrar.',
  }
}

export async function entrar(
  _anterior: EstadoFormulario,
  datos: FormData,
): Promise<EstadoFormulario> {
  const valores = { email: texto(datos, 'email').toLowerCase() }
  const password = clave(datos, 'password')

  if (!correoValido(valores.email) || !password) {
    return { estado: 'error', aviso: 'Escribe tu correo y tu contraseña.', valores }
  }

  if (await frenar('entrar', 10, DIEZ_MINUTOS)) {
    return { estado: 'error', aviso: DEMASIADOS, valores }
  }

  try {
    await login({ collection: 'alumnos', config, email: valores.email, password })
  } catch (error) {
    if (error instanceof UnverifiedEmail) {
      return {
        estado: 'error',
        aviso:
          'Todavía no has confirmado tu correo. Busca el mensaje que te enviamos al crear la cuenta.',
        valores,
      }
    }

    if (error instanceof LockedAuth) {
      return {
        estado: 'error',
        aviso: 'La cuenta está bloqueada unos minutos por varios intentos fallidos.',
        valores,
      }
    }

    return { estado: 'error', aviso: 'El correo o la contraseña no son correctos.', valores }
  }

  redirect(destinoSeguro(texto(datos, 'destino')))
}

export async function salir() {
  await logout({ config })
  redirect('/cuenta/entrar?aviso=sesion-cerrada')
}

export async function pedirRecuperacion(
  _anterior: EstadoFormulario,
  datos: FormData,
): Promise<EstadoFormulario> {
  const email = texto(datos, 'email').toLowerCase()

  if (!correoValido(email)) {
    return { estado: 'error', errores: { email: 'Escribe un correo electrónico válido.' } }
  }

  if (await frenar('recuperar', 5, UNA_HORA)) return { estado: 'error', aviso: DEMASIADOS }

  try {
    const payload = await getPayload({ config })

    await payload.forgotPassword({ collection: 'alumnos', data: { email } })
  } catch (error) {
    console.error('No se pudo iniciar la recuperación de contraseña', error)
  }

  // La respuesta es la misma exista o no la cuenta.
  return {
    estado: 'hecho',
    aviso:
      'Si hay una cuenta con ese correo, te hemos enviado un enlace para cambiar la contraseña.',
  }
}

export async function elegirClaveNueva(
  _anterior: EstadoFormulario,
  datos: FormData,
): Promise<EstadoFormulario> {
  const token = texto(datos, 'token')
  const password = clave(datos, 'password')
  const errorClave = errorDeClave(password)

  if (errorClave) return { estado: 'error', errores: { password: errorClave } }
  if (await frenar('clave-nueva', 10, UNA_HORA)) return { estado: 'error', aviso: DEMASIADOS }

  try {
    const payload = await getPayload({ config })

    await payload.resetPassword({
      collection: 'alumnos',
      data: { token, password },
      overrideAccess: true,
    })
  } catch {
    return {
      estado: 'error',
      aviso: 'El enlace ha caducado o ya se ha usado. Pide uno nuevo.',
    }
  }

  redirect('/cuenta/entrar?aviso=clave-cambiada')
}

export async function cambiarClave(
  _anterior: EstadoFormulario,
  datos: FormData,
): Promise<EstadoFormulario> {
  const sesion = await obtenerSesion()

  if (sesion.tipo !== 'alumno') redirect('/cuenta/entrar')

  const actual = clave(datos, 'actual')
  const nueva = clave(datos, 'password')
  const errorClave = errorDeClave(nueva)

  if (errorClave) return { estado: 'error', errores: { password: errorClave } }
  if (await frenar('cambiar-clave', 10, UNA_HORA)) return { estado: 'error', aviso: DEMASIADOS }

  const payload = await getPayload({ config })
  const { email, id } = sesion.alumno

  try {
    await payload.login({ collection: 'alumnos', data: { email, password: actual } })
  } catch {
    return { estado: 'error', errores: { actual: 'La contraseña actual no es correcta.' } }
  }

  await payload.update({ collection: 'alumnos', id, data: { password: nueva } })
  // Renueva la sesión de este navegador con la contraseña nueva.
  await login({ collection: 'alumnos', config, email, password: nueva })

  redirect('/cuenta?aviso=clave-cambiada')
}

export async function borrarCuenta(
  _anterior: EstadoFormulario,
  datos: FormData,
): Promise<EstadoFormulario> {
  const sesion = await obtenerSesion()

  if (sesion.tipo !== 'alumno') redirect('/cuenta/entrar')
  if (await frenar('borrar-cuenta', 10, UNA_HORA)) return { estado: 'error', aviso: DEMASIADOS }

  const payload = await getPayload({ config })
  const { email, id } = sesion.alumno

  try {
    await payload.login({
      collection: 'alumnos',
      data: { email, password: clave(datos, 'actual') },
    })
  } catch {
    return { estado: 'error', errores: { actual: 'La contraseña no es correcta.' } }
  }

  await payload.delete({ collection: 'alumnos', id })
  await logout({ config })

  redirect('/cuenta/entrar?aviso=cuenta-borrada')
}

export async function comprar(
  _anterior: EstadoFormulario,
  datos: FormData,
): Promise<EstadoFormulario> {
  const slug = texto(datos, 'curso')
  const curso = await obtenerCurso(slug)

  if (!curso) return { estado: 'error', aviso: 'Este curso ya no está disponible.' }

  const sesion = await obtenerSesion()

  if (sesion.tipo !== 'alumno') {
    redirect(`/cuenta/entrar?destino=${encodeURIComponent(`/cursos/${curso.slug}`)}`)
  }

  if (await tieneAcceso(sesion, curso.id)) redirect(`/cursos/${curso.slug}`)
  if (curso.cerrado) return { estado: 'error', aviso: 'La venta de este curso está cerrada.' }

  if (datos.get('renuncia') !== 'si') {
    return {
      estado: 'error',
      errores: { renuncia: 'Marca la casilla para poder acceder al curso nada más comprarlo.' },
    }
  }

  if (await frenar('comprar', 10, DIEZ_MINUTOS)) return { estado: 'error', aviso: DEMASIADOS }

  const stripe = obtenerStripe()

  if (!stripe) {
    return {
      estado: 'error',
      aviso: 'La compra todavía no está disponible. Vuelve a intentarlo dentro de unos días.',
    }
  }

  const metadata = {
    alumno: String(sesion.alumno.id),
    curso: String(curso.id),
    renuncia: 'si',
  }
  let urlDePago: null | string = null

  try {
    const pago = await stripe.checkout.sessions.create({
      mode: 'payment',
      locale: 'es',
      customer_email: sesion.alumno.email,
      client_reference_id: String(sesion.alumno.id),
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: 'eur',
            unit_amount: aCentimos(curso.precio),
            product_data: { name: curso.titulo, description: curso.resumen || undefined },
          },
        },
      ],
      metadata,
      payment_intent_data: { metadata },
      success_url: `${urlSitio}/cursos/${curso.slug}?compra=hecha`,
      cancel_url: `${urlSitio}/cursos/${curso.slug}?compra=cancelada`,
    })

    urlDePago = pago.url
  } catch (error) {
    console.error('No se pudo abrir el pago en Stripe', error)
  }

  if (!urlDePago) {
    return {
      estado: 'error',
      aviso: 'No se ha podido abrir la página de pago. Inténtalo de nuevo en unos minutos.',
    }
  }

  redirect(urlDePago)
}

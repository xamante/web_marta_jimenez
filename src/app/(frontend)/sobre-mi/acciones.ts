'use server'

import config from '@payload-config'
import { headers } from 'next/headers'
import { getPayload } from 'payload'

export type EstadoContacto = {
  estado: 'inicial' | 'enviado' | 'error'
  aviso?: string
  errores?: Partial<Record<'nombre' | 'email' | 'mensaje', string>>
  valores?: { nombre: string; email: string; mensaje: string }
}

const LIMITE_MENSAJE = 5000
const ENVIOS_POR_HORA = 5
const UNA_HORA = 60 * 60 * 1000

// Freno sencillo contra envíos en ráfaga desde una misma dirección.
const enviosPorDireccion = new Map<string, number[]>()

function superaElLimite(direccion: string): boolean {
  const ahora = Date.now()
  const recientes = (enviosPorDireccion.get(direccion) ?? []).filter(
    (momento) => ahora - momento < UNA_HORA,
  )

  if (recientes.length >= ENVIOS_POR_HORA) {
    enviosPorDireccion.set(direccion, recientes)
    return true
  }

  recientes.push(ahora)
  enviosPorDireccion.set(direccion, recientes)
  return false
}

function texto(datos: FormData, campo: string): string {
  const valor = datos.get(campo)
  return typeof valor === 'string' ? valor.trim() : ''
}

export async function enviarMensaje(
  _anterior: EstadoContacto,
  datos: FormData,
): Promise<EstadoContacto> {
  // Campo trampa: las personas no lo ven; si llega relleno, es un robot.
  if (texto(datos, 'empresa')) {
    return { estado: 'enviado' }
  }

  const valores = {
    nombre: texto(datos, 'nombre'),
    email: texto(datos, 'email'),
    mensaje: texto(datos, 'mensaje'),
  }

  const errores: EstadoContacto['errores'] = {}

  if (!valores.nombre) errores.nombre = 'Escribe tu nombre.'
  else if (valores.nombre.length > 120) errores.nombre = 'El nombre es demasiado largo.'

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valores.email) || valores.email.length > 254) {
    errores.email = 'Escribe un correo electrónico válido.'
  }

  if (valores.mensaje.length < 10) errores.mensaje = 'El mensaje es demasiado corto.'
  else if (valores.mensaje.length > LIMITE_MENSAJE) {
    errores.mensaje = `El mensaje no puede superar los ${LIMITE_MENSAJE} caracteres.`
  }

  if (Object.keys(errores).length) {
    return { estado: 'error', errores, valores }
  }

  const cabeceras = await headers()
  const direccion = cabeceras.get('x-forwarded-for')?.split(',')[0]?.trim() || 'desconocida'

  if (superaElLimite(direccion)) {
    return {
      estado: 'error',
      aviso: 'Has enviado varios mensajes seguidos. Inténtalo de nuevo más tarde.',
      valores,
    }
  }

  try {
    const payload = await getPayload({ config })
    await payload.create({ collection: 'mensajes', data: valores })
  } catch (error) {
    console.error('No se pudo guardar el mensaje de contacto', error)

    return {
      estado: 'error',
      aviso: 'No se ha podido enviar el mensaje. Inténtalo de nuevo en unos minutos.',
      valores,
    }
  }

  return { estado: 'enviado' }
}

import { nombreSitio, urlSitio } from './sitio'

/**
 * Correos que envía la web al alumnado. Texto sencillo, con la tipografía del sitio
 * cuando el programa de correo la tiene y un enlace escrito por si el botón no funciona.
 */

const escapar = (texto: string) => texto.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

function plantilla({
  titulo,
  parrafos,
  boton,
}: {
  titulo: string
  parrafos: string[]
  boton?: { texto: string; url: string }
}) {
  const cuerpo = parrafos
    .map((parrafo) => `<p style="margin:0 0 16px;white-space:pre-line">${escapar(parrafo)}</p>`)
    .join('')
  const accion = boton
    ? `<p style="margin:28px 0"><a href="${escapar(boton.url)}" style="display:inline-block;padding:12px 24px;background:#A52B31;color:#F9EFDD;text-decoration:none;letter-spacing:0.12em;text-transform:uppercase;font-size:13px">${escapar(boton.texto)}</a></p><p style="margin:0 0 16px;font-size:14px">Si el botón no funciona, copia esta dirección en el navegador:<br>${escapar(boton.url)}</p>`
    : ''

  return `<!doctype html><html lang="es"><body style="margin:0;background:#F9EFDD;color:#26211F;font-family:'EB Garamond',Georgia,serif;font-size:18px;line-height:1.55"><div style="max-width:520px;margin:0 auto;padding:40px 24px"><h1 style="margin:0 0 24px;font-weight:400;font-size:28px;color:#A52B31">${escapar(titulo)}</h1>${cuerpo}${accion}<p style="margin:32px 0 0;border-top:1px solid #B3A28A;padding-top:16px;font-size:14px">${escapar(nombreSitio)}</p></div></body></html>`
}

const saludo = (nombre?: null | string) => (nombre?.trim() ? `Hola, ${nombre.trim()}:` : 'Hola:')

export const correoVerificacion = {
  asunto: 'Confirma tu correo',
  html: ({ nombre, token }: { nombre?: null | string; token: string }) =>
    plantilla({
      titulo: 'Confirma tu correo',
      parrafos: [
        saludo(nombre),
        'Para terminar de crear tu cuenta en la web de Marta Jiménez Serrano, confirma que este correo es tuyo.',
        'Si no has sido tú, puedes ignorar este mensaje.',
      ],
      boton: {
        texto: 'Confirmar correo',
        url: `${urlSitio}/cuenta/verificar?token=${encodeURIComponent(token)}`,
      },
    }),
}

export const correoRecuperacion = {
  asunto: 'Cambia tu contraseña',
  html: ({ nombre, token }: { nombre?: null | string; token: string }) =>
    plantilla({
      titulo: 'Cambia tu contraseña',
      parrafos: [
        saludo(nombre),
        'Hemos recibido una petición para cambiar la contraseña de tu cuenta. El enlace caduca en una hora.',
        'Si no has sido tú, puedes ignorar este mensaje: tu contraseña sigue siendo la misma.',
      ],
      boton: {
        texto: 'Elegir contraseña nueva',
        url: `${urlSitio}/cuenta/nueva-clave?token=${encodeURIComponent(token)}`,
      },
    }),
}

export const correoCompra = {
  asunto: (curso: string) => `Ya tienes acceso a «${curso}»`,
  html: ({ nombre, curso, slug }: { nombre?: null | string; curso: string; slug: string }) =>
    plantilla({
      titulo: 'Gracias por tu compra',
      parrafos: [
        saludo(nombre),
        `Tu pago se ha completado y ya tienes acceso a «${curso}». Puedes entrar cuando quieras, sin fecha de caducidad.`,
        'El recibo del pago te llega en un correo aparte.',
      ],
      boton: { texto: 'Ir al curso', url: `${urlSitio}/cursos/${slug}` },
    }),
}

export const correoContacto = {
  asunto: (nombre: string) => `Mensaje de ${nombre} desde la web`,
  html: ({ nombre, email, mensaje }: { nombre: string; email: string; mensaje: string }) =>
    plantilla({
      titulo: 'Mensaje desde la web',
      parrafos: [
        `De: ${nombre} (${email})`,
        ...mensaje.split(/\n{2,}/).map((parrafo) => parrafo.trim()),
        'Puedes contestar directamente a este correo. El mensaje también está guardado en el panel, en «Mensajes».',
      ],
    }),
}

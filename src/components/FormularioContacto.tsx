'use client'

import { useActionState } from 'react'

import { type EstadoContacto, enviarMensaje } from '@/app/(frontend)/sobre-mi/acciones'

const inicial: EstadoContacto = { estado: 'inicial' }

const claseCampo =
  'mt-2 block w-full border border-tinta/50 bg-transparent px-3 py-2 text-[1rem] focus:border-carmin focus:outline-none focus:ring-1 focus:ring-carmin'

export function FormularioContacto() {
  const [estado, accion, enviando] = useActionState(enviarMensaje, inicial)

  if (estado.estado === 'enviado') {
    return (
      <p aria-live="polite" className="text-center text-[1.15rem] italic" role="status">
        Gracias. Tu mensaje ha llegado.
      </p>
    )
  }

  return (
    <form action={accion} className="space-y-6" noValidate>
      <div>
        <label className="versalitas" htmlFor="nombre">
          Nombre
        </label>
        <input
          aria-describedby={estado.errores?.nombre ? 'error-nombre' : undefined}
          aria-invalid={Boolean(estado.errores?.nombre)}
          autoComplete="name"
          className={claseCampo}
          defaultValue={estado.valores?.nombre}
          id="nombre"
          maxLength={120}
          name="nombre"
          required
          type="text"
        />
        {estado.errores?.nombre ? (
          <p className="mt-1 text-[0.9rem] text-carmin" id="error-nombre">
            {estado.errores.nombre}
          </p>
        ) : null}
      </div>

      <div>
        <label className="versalitas" htmlFor="email">
          Correo electrónico
        </label>
        <input
          aria-describedby={estado.errores?.email ? 'error-email' : undefined}
          aria-invalid={Boolean(estado.errores?.email)}
          autoComplete="email"
          className={claseCampo}
          defaultValue={estado.valores?.email}
          id="email"
          maxLength={254}
          name="email"
          required
          type="email"
        />
        {estado.errores?.email ? (
          <p className="mt-1 text-[0.9rem] text-carmin" id="error-email">
            {estado.errores.email}
          </p>
        ) : null}
      </div>

      {/* Campo trampa contra robots: oculto para las personas y para los lectores de pantalla. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="empresa">No rellenes este campo</label>
        <input autoComplete="off" id="empresa" name="empresa" tabIndex={-1} type="text" />
      </div>

      <div>
        <label className="versalitas" htmlFor="mensaje">
          Mensaje
        </label>
        <textarea
          aria-describedby={estado.errores?.mensaje ? 'error-mensaje' : undefined}
          aria-invalid={Boolean(estado.errores?.mensaje)}
          className={claseCampo}
          defaultValue={estado.valores?.mensaje}
          id="mensaje"
          maxLength={5000}
          name="mensaje"
          required
          rows={7}
        />
        {estado.errores?.mensaje ? (
          <p className="mt-1 text-[0.9rem] text-carmin" id="error-mensaje">
            {estado.errores.mensaje}
          </p>
        ) : null}
      </div>

      {estado.aviso ? (
        <p aria-live="polite" className="text-carmin" role="alert">
          {estado.aviso}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-[0.85rem] italic">Tus datos se usan solo para responderte.</p>
        <button className="boton boton-lleno cursor-pointer" disabled={enviando} type="submit">
          {enviando ? 'Enviando…' : 'Enviar mensaje'}
        </button>
      </div>
    </form>
  )
}

'use client'

import { useActionState } from 'react'

import type { EstadoFormulario } from '@/app/(frontend)/cuenta/acciones'

export type Campo = {
  nombre: string
  etiqueta: string
  tipo?: 'email' | 'password' | 'text'
  autoComplete?: string
  ayuda?: string
}

export type Casilla = {
  nombre: string
  /** Texto de la casilla. Admite un enlace u otros elementos. */
  etiqueta: React.ReactNode
}

type Props = {
  accion: (anterior: EstadoFormulario, datos: FormData) => Promise<EstadoFormulario>
  campos?: Campo[]
  casillas?: Casilla[]
  /** Valores que viajan con el formulario sin mostrarse. */
  ocultos?: Record<string, string>
  boton: string
  /** Texto del botón mientras se envía. */
  enviando?: string
  /** Si es verdadero, al terminar bien se sustituye el formulario por el aviso. */
  cerrarAlTerminar?: boolean
  /** Para repetir el mismo formulario en una página sin que choquen los identificadores. */
  prefijo?: string
  children?: React.ReactNode
}

const inicial: EstadoFormulario = { estado: 'inicial' }

const claseCampo =
  'mt-2 block w-full border border-tinta/50 bg-transparent px-3 py-2 text-[1rem] focus:border-carmin focus:outline-none focus:ring-1 focus:ring-carmin'

/** Formulario de la web: campos, casillas, errores por campo y aviso general. */
export function Formulario({
  accion,
  campos = [],
  casillas = [],
  ocultos = {},
  boton,
  enviando = 'Un momento…',
  cerrarAlTerminar = false,
  prefijo = 'campo',
  children,
}: Props) {
  const [estado, enviar, pendiente] = useActionState(accion, inicial)

  if (estado.estado === 'hecho' && cerrarAlTerminar) {
    return (
      <p aria-live="polite" className="text-center text-[1.1rem] italic" role="status">
        {estado.aviso}
      </p>
    )
  }

  return (
    <form action={enviar} className="space-y-6" noValidate>
      {Object.entries(ocultos).map(([nombre, valor]) => (
        <input key={nombre} name={nombre} type="hidden" value={valor} />
      ))}

      {campos.map((campo) => {
        const id = `${prefijo}-${campo.nombre}`
        const error = estado.errores?.[campo.nombre]
        const descripcion = [error ? `${id}-error` : '', campo.ayuda ? `${id}-ayuda` : '']
          .filter(Boolean)
          .join(' ')

        return (
          <div key={campo.nombre}>
            <label className="versalitas" htmlFor={id}>
              {campo.etiqueta}
            </label>
            <input
              aria-describedby={descripcion || undefined}
              aria-invalid={Boolean(error)}
              autoComplete={campo.autoComplete}
              className={claseCampo}
              // Las contraseñas no se devuelven al navegador tras un error.
              defaultValue={campo.tipo === 'password' ? undefined : estado.valores?.[campo.nombre]}
              id={id}
              name={campo.nombre}
              required
              type={campo.tipo ?? 'text'}
            />
            {campo.ayuda ? (
              <p className="mt-1 text-[0.85rem] italic" id={`${id}-ayuda`}>
                {campo.ayuda}
              </p>
            ) : null}
            {error ? (
              <p className="mt-1 text-[0.9rem] text-carmin" id={`${id}-error`}>
                {error}
              </p>
            ) : null}
          </div>
        )
      })}

      {casillas.map((casilla) => {
        const id = `${prefijo}-${casilla.nombre}`
        const error = estado.errores?.[casilla.nombre]

        return (
          <div key={casilla.nombre}>
            <div className="flex items-start gap-3">
              <input
                aria-describedby={error ? `${id}-error` : undefined}
                aria-invalid={Boolean(error)}
                className="mt-[0.35rem] size-4 shrink-0 accent-carmin"
                id={id}
                name={casilla.nombre}
                type="checkbox"
                value="si"
              />
              <label className="text-[0.95rem] leading-snug" htmlFor={id}>
                {casilla.etiqueta}
              </label>
            </div>
            {error ? (
              <p className="mt-1 text-[0.9rem] text-carmin" id={`${id}-error`}>
                {error}
              </p>
            ) : null}
          </div>
        )
      })}

      {estado.aviso ? (
        <p
          aria-live="polite"
          className={estado.estado === 'error' ? 'text-carmin' : 'italic'}
          role={estado.estado === 'error' ? 'alert' : 'status'}
        >
          {estado.aviso}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="text-[0.9rem]">{children}</div>
        <button className="boton boton-lleno cursor-pointer" disabled={pendiente} type="submit">
          {pendiente ? enviando : boton}
        </button>
      </div>
    </form>
  )
}

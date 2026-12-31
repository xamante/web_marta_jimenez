import Link from 'next/link'

import { salir } from '@/app/(frontend)/cuenta/acciones'
import type { Sesion } from '@/lib/sesion'

/** Franja de las páginas de cursos: con qué cuenta se ha entrado y cómo salir de ella. */
export function BarraSesion({ sesion }: { sesion: Sesion }) {
  if (sesion.tipo === 'ninguna') return null

  return (
    <aside aria-label="Tu sesión" className="border-b border-papel/60">
      <div className="mx-auto flex max-w-pagina flex-wrap items-center justify-center gap-x-7 px-6 py-2 text-center md:justify-end">
        <p className="w-full py-1 text-[0.9rem] italic wrap-anywhere md:w-auto">
          {sesion.tipo === 'alumno'
            ? `Has entrado como ${sesion.alumno.nombre}`
            : 'Has entrado con una cuenta del panel'}
        </p>
        <Link className="versalitas enlace-discreto py-2" href="/cuenta">
          Mi cuenta
        </Link>
        <form action={salir}>
          <button
            className="versalitas enlace-discreto cursor-pointer py-2 underline-offset-4 hover:underline"
            type="submit"
          >
            Cerrar sesión
          </button>
        </form>
      </div>
    </aside>
  )
}

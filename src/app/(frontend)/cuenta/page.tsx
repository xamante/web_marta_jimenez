import config from '@payload-config'
import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'

import { CabeceraPagina } from '@/components/CabeceraPagina'
import { Formulario } from '@/components/Formulario'
import { TituloSeccion } from '@/components/TituloSeccion'
import { precioLegible } from '@/lib/pagos'
import { obtenerSesion } from '@/lib/sesion'

import { borrarCuenta, cambiarClave, salir } from './acciones'

export const metadata: Metadata = { title: 'Mi cuenta' }

const formatoFecha = new Intl.DateTimeFormat('es-ES', {
  dateStyle: 'long',
  timeZone: 'Europe/Madrid',
})

type Props = {
  searchParams: Promise<{ aviso?: string }>
}

export default async function Cuenta({ searchParams }: Props) {
  const { aviso } = await searchParams
  const sesion = await obtenerSesion()

  if (sesion.tipo === 'personal') {
    return (
      <>
        <CabeceraPagina etiqueta="Cursos" titulo="Mi cuenta" />
        <section className="mx-auto mt-12 max-w-lectura px-6 text-center md:mt-16">
          <p>
            Has entrado con una cuenta del panel, que puede ver todos los cursos. Las cuentas de
            alumnado se gestionan desde el <Link href="/admin">panel</Link>.
          </p>
          <p className="mt-4">
            Para ver la web como la ve una alumna o un alumno, cierra esta sesión y entra con una
            cuenta de alumnado.
          </p>
          <form action={salir} className="mt-8">
            <button className="boton cursor-pointer" type="submit">
              Cerrar sesión
            </button>
          </form>
        </section>
      </>
    )
  }

  if (sesion.tipo !== 'alumno') redirect('/cuenta/entrar')

  const { alumno } = sesion
  const payload = await getPayload({ config })
  const { docs: matriculas } = await payload.find({
    collection: 'matriculas',
    where: { alumno: { equals: alumno.id } },
    sort: '-createdAt',
    depth: 1,
    pagination: false,
  })

  const filas = matriculas.flatMap((matricula) =>
    typeof matricula.curso === 'object' ? [{ matricula, curso: matricula.curso }] : [],
  )
  // Un curso que aún es borrador no se enseña aunque ya haya una invitación.
  const activas = filas.filter(
    ({ matricula, curso }) => matricula.estado === 'activa' && curso._status === 'published',
  )
  const compras = filas.filter(({ matricula }) => matricula.origen === 'compra')

  return (
    <>
      <CabeceraPagina etiqueta="Cursos" titulo="Mi cuenta">
        <p>
          {alumno.nombre} · {alumno.email}
        </p>
        {aviso === 'clave-cambiada' ? (
          <p className="mt-4 italic" role="status">
            Contraseña cambiada.
          </p>
        ) : null}
        <form action={salir} className="mt-6">
          <button className="boton cursor-pointer" type="submit">
            Cerrar sesión
          </button>
        </form>
      </CabeceraPagina>

      <section aria-labelledby="mis-cursos" className="mx-auto mt-16 max-w-[46rem] px-6 md:mt-20">
        <TituloSeccion id="mis-cursos">Mis cursos</TituloSeccion>
        {activas.length ? (
          <ul className="border-t border-papel/70">
            {activas.map(({ matricula, curso }) => (
              <li
                className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-papel/70 py-5"
                key={matricula.id}
              >
                <h3 className="text-[1.25rem]">{curso.titulo}</h3>
                <Link className="versalitas" href={`/cursos/${curso.slug}`}>
                  Ir al curso<span className="sr-only">: {curso.titulo}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center italic">
            Todavía no tienes ningún curso. <Link href="/cursos">Ver los cursos</Link>
          </p>
        )}
      </section>

      {compras.length ? (
        <section aria-labelledby="compras" className="mx-auto mt-24 max-w-[46rem] px-6 md:mt-32">
          <TituloSeccion id="compras">Compras</TituloSeccion>
          <ul className="border-t border-papel/70">
            {compras.map(({ matricula, curso }) => (
              <li
                className="grid items-baseline gap-x-8 gap-y-1 border-b border-papel/70 py-5 md:grid-cols-[1fr_auto]"
                key={matricula.id}
              >
                <div>
                  <h3 className="text-[1.25rem]">{curso.titulo}</h3>
                  <p className="mt-1 italic">
                    {matricula.pagadoEl ? formatoFecha.format(new Date(matricula.pagadoEl)) : ''}
                    {matricula.estado === 'retirada' ? ' · Devuelta' : ''}
                  </p>
                </div>
                <p className="versalitas">{precioLegible(matricula.importe ?? 0)}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="clave" className="mx-auto mt-24 max-w-[26rem] px-6 md:mt-32">
        <TituloSeccion id="clave">Cambiar la contraseña</TituloSeccion>
        <Formulario
          accion={cambiarClave}
          boton="Cambiar contraseña"
          campos={[
            {
              nombre: 'actual',
              etiqueta: 'Contraseña actual',
              tipo: 'password',
              autoComplete: 'current-password',
            },
            {
              nombre: 'password',
              etiqueta: 'Contraseña nueva',
              tipo: 'password',
              autoComplete: 'new-password',
              ayuda: 'Al menos 10 caracteres.',
            },
          ]}
          prefijo="clave"
        />
      </section>

      <section aria-labelledby="borrar" className="mx-auto mt-24 max-w-[26rem] px-6 md:mt-32">
        <TituloSeccion id="borrar">Borrar mi cuenta</TituloSeccion>
        <p className="mb-8 text-center">
          Se borran tu cuenta, tus datos y tu acceso a los cursos comprados. No se puede deshacer.
        </p>
        <Formulario
          accion={borrarCuenta}
          boton="Borrar mi cuenta"
          campos={[
            {
              nombre: 'actual',
              etiqueta: 'Escribe tu contraseña para confirmar',
              tipo: 'password',
              autoComplete: 'current-password',
            },
          ]}
          prefijo="borrar"
        />
      </section>
    </>
  )
}

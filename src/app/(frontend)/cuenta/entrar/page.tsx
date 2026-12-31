import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'

import { CabeceraPagina } from '@/components/CabeceraPagina'
import { Formulario } from '@/components/Formulario'
import { obtenerSesion } from '@/lib/sesion'

import { entrar } from '../acciones'

export const metadata: Metadata = { title: 'Entrar' }

const avisos: Record<string, string> = {
  'clave-cambiada': 'Contraseña cambiada. Ya puedes entrar con la nueva.',
  'correo-confirmado': 'Correo confirmado. Ya puedes entrar.',
  'cuenta-borrada': 'Tu cuenta y tus datos se han borrado.',
  'sesion-cerrada': 'Has cerrado la sesión.',
}

type Props = {
  searchParams: Promise<{ aviso?: string; destino?: string }>
}

export default async function Entrar({ searchParams }: Props) {
  const { aviso, destino = '' } = await searchParams
  const sesion = await obtenerSesion()

  if (sesion.tipo === 'alumno') redirect('/cuenta')

  const registro = destino
    ? `/cuenta/registro?destino=${encodeURIComponent(destino)}`
    : '/cuenta/registro'

  return (
    <>
      <CabeceraPagina etiqueta="Cursos" titulo="Entrar" />

      <section className="mx-auto mt-12 max-w-[26rem] px-6 md:mt-16">
        {aviso && avisos[aviso] ? (
          <p className="mb-8 text-center italic" role="status">
            {avisos[aviso]}
          </p>
        ) : null}

        <Formulario
          accion={entrar}
          boton="Entrar"
          campos={[
            {
              nombre: 'email',
              etiqueta: 'Correo electrónico',
              tipo: 'email',
              autoComplete: 'email',
            },
            {
              nombre: 'password',
              etiqueta: 'Contraseña',
              tipo: 'password',
              autoComplete: 'current-password',
            },
          ]}
          ocultos={{ destino }}
        >
          <Link href="/cuenta/recuperar">He olvidado mi contraseña</Link>
        </Formulario>

        <p className="mt-12 border-t border-papel/70 pt-8 text-center">
          ¿Aún no tienes cuenta? <Link href={registro}>Crear una cuenta</Link>
        </p>
      </section>
    </>
  )
}

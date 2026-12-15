import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'

import { CabeceraPagina } from '@/components/CabeceraPagina'
import { Formulario } from '@/components/Formulario'
import { obtenerSesion } from '@/lib/sesion'

import { registrar } from '../acciones'

export const metadata: Metadata = { title: 'Crear una cuenta' }

type Props = {
  searchParams: Promise<{ destino?: string }>
}

export default async function Registro({ searchParams }: Props) {
  const { destino = '' } = await searchParams
  const sesion = await obtenerSesion()

  if (sesion.tipo === 'alumno') redirect('/cuenta')

  const entrada = destino
    ? `/cuenta/entrar?destino=${encodeURIComponent(destino)}`
    : '/cuenta/entrar'

  return (
    <>
      <CabeceraPagina etiqueta="Cursos" titulo="Crear una cuenta">
        <p>Con tu cuenta compras los cursos y entras en ellos cuando quieras.</p>
      </CabeceraPagina>

      <section className="mx-auto mt-12 max-w-[26rem] px-6 md:mt-16">
        <Formulario
          accion={registrar}
          boton="Crear cuenta"
          campos={[
            { nombre: 'nombre', etiqueta: 'Nombre', autoComplete: 'name' },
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
              autoComplete: 'new-password',
              ayuda: 'Al menos 10 caracteres.',
            },
          ]}
          casillas={[
            {
              nombre: 'privacidad',
              etiqueta: (
                <>
                  Acepto que se guarden mi nombre y mi correo para gestionar mi cuenta y mis
                  compras, como explica la{' '}
                  <Link href="/privacidad" target="_blank">
                    política de privacidad
                  </Link>
                  .
                </>
              ),
            },
          ]}
          cerrarAlTerminar
        />

        <p className="mt-12 border-t border-papel/70 pt-8 text-center">
          ¿Ya tienes cuenta? <Link href={entrada}>Entrar</Link>
        </p>
      </section>
    </>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'

import { CabeceraPagina } from '@/components/CabeceraPagina'
import { Formulario } from '@/components/Formulario'

import { elegirClaveNueva } from '../acciones'

export const metadata: Metadata = { title: 'Contraseña nueva' }

type Props = {
  searchParams: Promise<{ token?: string }>
}

export default async function ClaveNueva({ searchParams }: Props) {
  const { token = '' } = await searchParams

  return (
    <>
      <CabeceraPagina etiqueta="Cursos" titulo="Contraseña nueva" />

      <section className="mx-auto mt-12 max-w-[26rem] px-6 md:mt-16">
        {token ? (
          <Formulario
            accion={elegirClaveNueva}
            boton="Guardar contraseña"
            campos={[
              {
                nombre: 'password',
                etiqueta: 'Contraseña nueva',
                tipo: 'password',
                autoComplete: 'new-password',
                ayuda: 'Al menos 10 caracteres.',
              },
            ]}
            ocultos={{ token }}
          >
            <Link href="/cuenta/recuperar">Pedir otro enlace</Link>
          </Formulario>
        ) : (
          <p className="text-center">
            Este enlace no es válido. <Link href="/cuenta/recuperar">Pide uno nuevo</Link>.
          </p>
        )}
      </section>
    </>
  )
}

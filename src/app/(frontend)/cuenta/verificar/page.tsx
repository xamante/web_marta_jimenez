import config from '@payload-config'
import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'

import { CabeceraPagina } from '@/components/CabeceraPagina'

export const metadata: Metadata = { title: 'Confirmar el correo' }

type Props = {
  searchParams: Promise<{ token?: string }>
}

/** Destino del enlace del correo de confirmación. */
export default async function Verificar({ searchParams }: Props) {
  const { token = '' } = await searchParams
  let confirmado = false

  if (token) {
    try {
      const payload = await getPayload({ config })

      confirmado = await payload.verifyEmail({ collection: 'alumnos', token })
    } catch {
      // Enlace usado o no válido: se explica abajo.
    }
  }

  if (confirmado) redirect('/cuenta/entrar?aviso=correo-confirmado')

  return (
    <>
      <CabeceraPagina etiqueta="Cursos" titulo="Confirmar el correo" />

      <section className="mx-auto mt-12 max-w-[26rem] px-6 text-center md:mt-16">
        <p>
          Este enlace no es válido o ya se ha usado. Si ya confirmaste tu correo, puedes{' '}
          <Link href="/cuenta/entrar">entrar</Link>.
        </p>
      </section>
    </>
  )
}

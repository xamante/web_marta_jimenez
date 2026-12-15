import type { Metadata } from 'next'
import Link from 'next/link'

import { CabeceraPagina } from '@/components/CabeceraPagina'
import { Formulario } from '@/components/Formulario'

import { pedirRecuperacion } from '../acciones'

export const metadata: Metadata = { title: 'Recuperar la contraseña' }

export default function Recuperar() {
  return (
    <>
      <CabeceraPagina etiqueta="Cursos" titulo="Recuperar la contraseña">
        <p>Escribe tu correo y te enviaremos un enlace para elegir una contraseña nueva.</p>
      </CabeceraPagina>

      <section className="mx-auto mt-12 max-w-[26rem] px-6 md:mt-16">
        <Formulario
          accion={pedirRecuperacion}
          boton="Enviar enlace"
          campos={[
            {
              nombre: 'email',
              etiqueta: 'Correo electrónico',
              tipo: 'email',
              autoComplete: 'email',
            },
          ]}
          cerrarAlTerminar
        >
          <Link href="/cuenta/entrar">Volver a entrar</Link>
        </Formulario>
      </section>
    </>
  )
}

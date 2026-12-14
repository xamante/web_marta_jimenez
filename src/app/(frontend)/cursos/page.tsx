import type { Metadata } from 'next'

import { CabeceraPagina } from '@/components/CabeceraPagina'
import { MarcoBlanche } from '@/components/MarcoBlanche'

export const metadata: Metadata = {
  title: 'Cursos',
  description: 'Cursos de escritura creativa de Marta Jiménez Serrano.',
}

export default function Cursos() {
  return (
    <>
      <CabeceraPagina etiqueta="Escritura creativa" titulo="Cursos" />

      <section className="mx-auto mt-16 max-w-[46rem] px-6 md:mt-20">
        <MarcoBlanche>
          <div className="px-9 py-14 text-center md:px-16 md:py-20">
            <p className="versalitas">Muy pronto</p>
            <h2 className="mt-4 text-[1.7rem] text-carmin md:text-[2rem]">Cursos de escritura</h2>
            <p className="mx-auto mt-5 max-w-[26rem]">
              Cursos grabados, con vídeo y texto, para seguir a tu ritmo. Esta página se abrirá en
              cuanto esté listo el primero.
            </p>
          </div>
        </MarcoBlanche>
      </section>
    </>
  )
}

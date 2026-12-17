import type { Metadata } from 'next'

import { CabeceraPagina } from '@/components/CabeceraPagina'
import { ListaPiezas } from '@/components/ListaPiezas'
import { MarcoBlanche } from '@/components/MarcoBlanche'
import { TituloSeccion } from '@/components/TituloSeccion'
import { radio, television } from '@/content/medios'

export const metadata: Metadata = {
  title: 'Televisión y radio',
  description:
    'Programas de televisión y radio con Marta Jiménez Serrano, como Ovejas eléctricas (RTVE).',
}

export default function TelevisionYRadio() {
  return (
    <>
      <CabeceraPagina etiqueta="Con Marta Jiménez Serrano" titulo="Televisión y radio" />

      <section aria-labelledby="television" className="mx-auto mt-16 max-w-[46rem] px-6 md:mt-20">
        <TituloSeccion id="television">Televisión</TituloSeccion>
        <MarcoBlanche>
          <div className="px-9 py-14 md:px-16 md:py-16">
            <p className="versalitas text-center">{television.medio}</p>
            <h3 className="mt-4 text-center text-[1.7rem] text-carmin md:text-[2rem]">
              {television.titulo}
            </h3>
            <div className="mt-6 space-y-4">
              {television.parrafos.map((parrafo) => (
                <p key={parrafo.slice(0, 40)}>{parrafo}</p>
              ))}
            </div>
            <p className="mt-8 text-center">
              <a className="boton" href={television.url} rel="noopener noreferrer" target="_blank">
                {television.accion}
              </a>
            </p>
          </div>
        </MarcoBlanche>
      </section>

      {/* Aparece cuando hay algún programa en `src/content/medios.ts`. */}
      {radio.length ? (
        <section aria-labelledby="radio" className="mx-auto mt-24 max-w-[50rem] px-6 md:mt-32">
          <TituloSeccion id="radio">Radio</TituloSeccion>
          <ListaPiezas
            piezas={radio.map((programa) => ({
              titulo: programa.titulo,
              etiqueta: programa.medio,
              descripcion: programa.descripcion,
              url: programa.url,
              accion: 'Escuchar',
            }))}
          />
        </section>
      ) : null}
    </>
  )
}

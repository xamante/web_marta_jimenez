import type { Metadata } from 'next'

import { CabeceraPagina } from '@/components/CabeceraPagina'
import { ListaPiezas } from '@/components/ListaPiezas'
import { MarcoBlanche } from '@/components/MarcoBlanche'
import { TituloSeccion } from '@/components/TituloSeccion'
import { charlas, television } from '@/content/charlas'

export const metadata: Metadata = {
  title: 'Charlas y medios',
  description:
    'Presentaciones, clubes de lectura y conversaciones con Marta Jiménez Serrano, y su colaboración en Ovejas eléctricas (RTVE).',
}

const formatoFecha = new Intl.DateTimeFormat('es-ES', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export default function Charlas() {
  return (
    <>
      <CabeceraPagina etiqueta="Con Marta Jiménez Serrano" titulo="Charlas y medios" />

      <section className="mx-auto mt-16 max-w-[50rem] px-6 md:mt-20">
        <ListaPiezas
          piezas={charlas.map((charla) => ({
            titulo: charla.titulo,
            etiqueta: charla.fecha
              ? formatoFecha.format(new Date(charla.fecha)).replace('.', '')
              : charla.etiquetaFecha,
            descripcion: charla.descripcion,
            url: charla.url,
            accion: 'Ver vídeo',
          }))}
        />
      </section>

      <section aria-labelledby="television" className="mx-auto mt-24 max-w-[46rem] px-6 md:mt-32">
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
                Ver en RTVE
              </a>
            </p>
          </div>
        </MarcoBlanche>
      </section>
    </>
  )
}

import type { Metadata } from 'next'

import { CabeceraPagina } from '@/components/CabeceraPagina'
import { ListaPiezas } from '@/components/ListaPiezas'
import { TituloSeccion } from '@/components/TituloSeccion'
import { columnasElMundo, relatos, urlAutoraElMundo } from '@/content/textos'

export const metadata: Metadata = {
  title: 'Textos',
  description: 'Artículos, columnas y relatos de Marta Jiménez Serrano publicados en prensa.',
}

export default function Textos() {
  return (
    <>
      <CabeceraPagina etiqueta="Artículos y relatos" titulo="Textos" />

      <section aria-labelledby="relatos" className="mx-auto mt-16 max-w-[46rem] px-6 md:mt-20">
        <TituloSeccion id="relatos">Relatos y otros textos</TituloSeccion>
        <ListaPiezas
          piezas={relatos.map((texto) => ({
            titulo: texto.titulo,
            etiqueta: texto.medio,
            descripcion: texto.descripcion,
            url: texto.url,
            accion: 'Leer',
          }))}
        />
      </section>

      <section aria-labelledby="columnas" className="mx-auto mt-24 max-w-[46rem] px-6 md:mt-32">
        <TituloSeccion id="columnas">Columnas en El Mundo</TituloSeccion>
        <ListaPiezas
          piezas={columnasElMundo.map((texto) => ({
            titulo: texto.titulo,
            url: texto.url,
            accion: 'Leer',
          }))}
        />
        <p className="mt-8 text-center">
          <a className="boton" href={urlAutoraElMundo} rel="noopener noreferrer" target="_blank">
            Todas las columnas en El Mundo
          </a>
        </p>
      </section>
    </>
  )
}

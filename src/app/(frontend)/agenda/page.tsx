import type { Metadata } from 'next'

import { CabeceraPagina } from '@/components/CabeceraPagina'
import { ListaAgenda } from '@/components/ListaAgenda'
import { TituloSeccion } from '@/components/TituloSeccion'
import { eventosPasados, proximosEventos } from '@/content/agenda'

export const metadata: Metadata = {
  title: 'Agenda',
  description: 'Próximos encuentros, presentaciones y charlas de Marta Jiménez Serrano.',
}

// La página se regenera cada hora para que los eventos pasen solos al archivo.
export const revalidate = 3600

export default function Agenda() {
  const proximos = proximosEventos()
  const pasados = eventosPasados()

  return (
    <>
      <CabeceraPagina etiqueta="Encuentros con Marta Jiménez Serrano" titulo="Agenda" />

      <section className="mx-auto mt-16 max-w-[46rem] px-6 md:mt-20">
        {proximos.length ? (
          <ListaAgenda eventos={proximos} />
        ) : (
          <p className="text-center italic">No hay citas anunciadas por ahora.</p>
        )}
      </section>

      {pasados.length ? (
        <section aria-labelledby="archivo" className="mx-auto mt-24 max-w-[46rem] px-6 md:mt-32">
          <TituloSeccion id="archivo">Archivo</TituloSeccion>
          <ListaAgenda eventos={pasados} />
        </section>
      ) : null}
    </>
  )
}

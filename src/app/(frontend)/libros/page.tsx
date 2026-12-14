import type { Metadata } from 'next'
import Image from 'next/image'

import { CabeceraPagina } from '@/components/CabeceraPagina'
import { ListaPiezas } from '@/components/ListaPiezas'
import { TarjetaLibro } from '@/components/TarjetaLibro'
import { TituloSeccion } from '@/components/TituloSeccion'
import { obtenerColaboraciones, obtenerLibros, obtenerTraducciones } from '@/lib/datos'

// Lee del panel en cada visita (con caché).
export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const titulos = (await obtenerLibros()).map((libro) => libro.titulo)
  const lista = new Intl.ListFormat('es', { type: 'conjunction' }).format(titulos)

  return {
    title: 'Libros',
    description: titulos.length
      ? `Los libros de Marta Jiménez Serrano: ${lista}.`
      : 'Los libros de Marta Jiménez Serrano.',
  }
}

export default async function Libros() {
  const [libros, traducciones, colaboraciones] = await Promise.all([
    obtenerLibros(),
    obtenerTraducciones(),
    obtenerColaboraciones(),
  ])

  return (
    <>
      <CabeceraPagina titulo="Libros" />

      <section className="mx-auto mt-16 max-w-pagina px-6 md:mt-20">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-8">
          {libros.map((libro, indice) => (
            <li key={libro.slug}>
              <TarjetaLibro libro={libro} prioridad={indice < 2} />
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="traducciones"
        className="mx-auto mt-24 max-w-pagina px-6 md:mt-32"
        id="otros"
      >
        <TituloSeccion id="traducciones">Traducciones</TituloSeccion>
        <ul className="mx-auto grid max-w-[40rem] grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:gap-x-10">
          {traducciones.map((traduccion) => {
            const contenido = (
              <>
                {traduccion.portada ? (
                  <Image
                    alt={`Cubierta de ${traduccion.titulo}`}
                    className="portada"
                    height={traduccion.portada.alto}
                    sizes="(min-width: 40rem) 12rem, 44vw"
                    src={traduccion.portada.src}
                    width={traduccion.portada.ancho}
                  />
                ) : null}
                <h3 className="mt-5 text-[1.15rem] text-carmin">{traduccion.titulo}</h3>
                <p className="mt-1 text-[0.9rem] italic text-tinta">
                  {[traduccion.idioma, traduccion.editorial].filter(Boolean).join(', ')}
                </p>
              </>
            )

            return (
              <li className="text-center" key={traduccion.titulo}>
                {traduccion.url ? (
                  <a
                    className="block no-underline"
                    href={traduccion.url}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {contenido}
                  </a>
                ) : (
                  contenido
                )}
              </li>
            )
          })}
        </ul>
      </section>

      <section
        aria-labelledby="colaboraciones"
        className="mx-auto mt-24 max-w-[46rem] px-6 md:mt-32"
      >
        <TituloSeccion id="colaboraciones">Antologías y libros colectivos</TituloSeccion>
        <ListaPiezas
          piezas={colaboraciones.map((colaboracion) => ({
            titulo: colaboracion.titulo,
            etiqueta: String(colaboracion.anio),
            descripcion: [colaboracion.editorial, colaboracion.descripcion]
              .filter(Boolean)
              .join('. '),
            url: colaboracion.url,
            accion: 'Web de la editorial',
          }))}
        />
      </section>
    </>
  )
}

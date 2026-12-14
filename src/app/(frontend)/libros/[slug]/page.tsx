import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'

import { buscarLibro, libros, traducciones } from '@/content/libros'

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return libros.map((libro) => ({ slug: libro.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const libro = buscarLibro(slug)

  if (!libro) return {}

  return {
    title: libro.titulo,
    description: libro.entradilla ?? `${libro.titulo} (${libro.editorial}, ${libro.anio}).`,
  }
}

export default async function FichaLibro({ params }: Props) {
  const { slug } = await params
  const libro = buscarLibro(slug)

  if (!libro) notFound()

  const traduccionesDelLibro = traducciones.filter(
    (traduccion) => traduccion.original === libro.titulo,
  )

  return (
    <article className="mx-auto grid max-w-pagina gap-12 px-6 pt-12 md:grid-cols-[2fr_3fr] md:gap-20 md:pt-20">
      <div className="mx-auto w-full max-w-[19rem] md:max-w-none">
        <Image
          alt={`Cubierta de ${libro.titulo}`}
          className="portada md:sticky md:top-10"
          height={libro.portada.alto}
          priority
          sizes="(min-width: 48rem) 26rem, 19rem"
          src={libro.portada.src}
          width={libro.portada.ancho}
        />
      </div>

      <div className="mx-auto w-full max-w-lectura">
        {libro.genero ? <p className="versalitas">{libro.genero}</p> : null}
        <h1 className="mt-3 text-[2.5rem] text-carmin md:text-[3.3rem]">{libro.titulo}</h1>
        <p className="mt-4 italic">
          {libro.editorial}, {libro.anio}
        </p>
        <hr className="filete mt-8" />

        {libro.cita ? (
          <figure className="mt-10">
            <blockquote className="text-[1.2rem] italic leading-normal md:text-[1.3rem]">
              «{libro.cita.texto}».
            </blockquote>
            <figcaption className="versalitas mt-4">{libro.cita.autor}</figcaption>
          </figure>
        ) : null}

        {libro.premios?.length ? (
          <ul className="mt-10 border-y border-papel/70 py-5">
            {libro.premios.map((premio) => (
              <li className="py-1 text-[0.95rem]" key={premio}>
                {premio}
              </li>
            ))}
          </ul>
        ) : null}

        {libro.entradilla ? (
          <p className="mt-10 text-[1.15rem] leading-normal">{libro.entradilla}</p>
        ) : null}

        {libro.sinopsis?.length ? (
          <div className="mt-6 space-y-5">
            {libro.sinopsis.map((parrafo) => (
              <p key={parrafo.slice(0, 40)}>{parrafo}</p>
            ))}
          </div>
        ) : (
          <p className="mt-10 italic">Muy pronto, más información sobre este libro.</p>
        )}

        {libro.enlaces?.length ? (
          <ul className="mt-12 flex flex-wrap gap-4">
            {libro.enlaces.map((enlace, indice) => (
              <li key={enlace.url}>
                <a
                  className={indice === 0 ? 'boton boton-lleno' : 'boton'}
                  href={enlace.url}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {enlace.etiqueta}
                </a>
              </li>
            ))}
          </ul>
        ) : null}

        {libro.presentacion ? (
          <section className="mt-14 border-t border-papel/70 pt-8">
            <h2 className="versalitas">La presentación del libro</h2>
            <p className="mt-3">{libro.presentacion.texto}</p>
            <p className="mt-4">
              <a
                className="versalitas"
                href={libro.presentacion.url}
                rel="noopener noreferrer"
                target="_blank"
              >
                Ver vídeo
              </a>
            </p>
          </section>
        ) : null}

        {traduccionesDelLibro.length ? (
          <section className="mt-10 border-t border-papel/70 pt-8">
            <h2 className="versalitas">Traducciones</h2>
            <ul className="mt-3">
              {traduccionesDelLibro.map((traduccion) => (
                <li key={traduccion.titulo}>
                  <em>{traduccion.titulo}</em>
                  {traduccion.editorial ? `, ${traduccion.editorial}` : ''} (
                  {traduccion.idioma.toLowerCase()}).
                  {traduccion.url ? (
                    <>
                      {' '}
                      <a href={traduccion.url} rel="noopener noreferrer" target="_blank">
                        Web de la editorial
                      </a>
                    </>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </article>
  )
}

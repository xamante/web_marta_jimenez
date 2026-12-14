import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'

import { AvisoVistaPrevia } from '@/components/AvisoVistaPrevia'
import { obtenerBorradorDeLibro, obtenerLibro, obtenerTraducciones } from '@/lib/datos'
import { enVistaPrevia } from '@/lib/vista-previa'

type Props = {
  params: Promise<{ slug: string }>
}

// Lee del panel en cada visita (con caché).
export const dynamic = 'force-dynamic'

/** Editorial y año, tolerando que falten en un borrador. */
function edicion(libro: { editorial?: string; anio?: number }) {
  return [libro.editorial, libro.anio].filter(Boolean).join(', ')
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const libro = await obtenerLibro(slug)

  if (!libro) return {}

  return {
    title: libro.titulo,
    description: libro.entradilla ?? `${libro.titulo} (${edicion(libro)}).`,
  }
}

export default async function FichaLibro({ params }: Props) {
  const { slug } = await params
  const vistaPrevia = await enVistaPrevia()
  const publicado = await obtenerLibro(slug)
  const libro = vistaPrevia ? await obtenerBorradorDeLibro(slug) : publicado

  if (!libro) notFound()

  const traduccionesDelLibro = (await obtenerTraducciones()).filter(
    (traduccion) => traduccion.slugOriginal === libro.slug,
  )

  return (
    <>
      {vistaPrevia ? (
        <AvisoVistaPrevia
          publicado={Boolean(publicado)}
          salida={`/vista-previa/salir?libro=${libro.slug}`}
        />
      ) : null}
      <article className="mx-auto grid max-w-pagina gap-12 px-6 pt-12 md:grid-cols-[2fr_3fr] md:gap-20 md:pt-20">
        <div className="mx-auto w-full max-w-[19rem] md:max-w-none">
          {libro.portada ? (
            <Image
              alt={`Cubierta de ${libro.titulo}`}
              className="portada md:sticky md:top-10"
              height={libro.portada.alto}
              priority
              sizes="(min-width: 48rem) 26rem, 19rem"
              src={libro.portada.src}
              width={libro.portada.ancho}
            />
          ) : null}
        </div>

        <div className="mx-auto w-full max-w-lectura">
          {libro.genero ? <p className="versalitas">{libro.genero}</p> : null}
          <h1 className="mt-3 text-[2.5rem] text-carmin md:text-[3.3rem]">{libro.titulo}</h1>
          <p className="mt-4 italic">{edicion(libro)}</p>
          <hr className="filete mt-8" />

          {libro.cita ? (
            <figure className="mt-10">
              <blockquote className="text-[1.2rem] italic leading-normal md:text-[1.3rem]">
                «{libro.cita.texto}».
              </blockquote>
              {libro.cita.autor ? (
                <figcaption className="versalitas mt-4">{libro.cita.autor}</figcaption>
              ) : null}
            </figure>
          ) : null}

          {libro.premios.length ? (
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

          {libro.sinopsis?.root.children.length ? (
            <RichText className="mt-6 space-y-5" data={libro.sinopsis} />
          ) : (
            <p className="mt-10 italic">Muy pronto, más información sobre este libro.</p>
          )}

          {libro.enlaces.length ? (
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
              {libro.presentacion.texto ? <p className="mt-3">{libro.presentacion.texto}</p> : null}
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
    </>
  )
}

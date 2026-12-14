import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { buscarTexto, textosAlojados } from '@/content/textos'
import { leerParrafos, sinMarcas } from '@/lib/textos'

type Props = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return textosAlojados.map((texto) => ({ slug: texto.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const texto = buscarTexto(slug)

  if (!texto) return {}

  const parrafos = await leerParrafos(slug)
  const comienzo = sinMarcas(parrafos.find((parrafo) => !esNumeroDeSeccion(parrafo)) ?? '')
  const description = comienzo.length > 160 ? `${comienzo.slice(0, 157).trimEnd()}…` : comienzo

  return {
    title: texto.titulo,
    description,
    openGraph: { type: 'article', title: texto.titulo, description },
  }
}

function esNumeroDeSeccion(parrafo: string) {
  return /^\d+$/.test(parrafo)
}

/** Convierte las cursivas marcadas entre asteriscos en `<em>`. */
function conCursivas(parrafo: string) {
  return parrafo
    .split('*')
    .map((tramo, indice) => (indice % 2 === 1 ? <em key={indice}>{tramo}</em> : tramo))
}

export default async function PaginaTexto({ params }: Props) {
  const { slug } = await params
  const texto = buscarTexto(slug)

  if (!texto) notFound()

  const parrafos = await leerParrafos(slug)

  return (
    <article className="mx-auto max-w-lectura px-6 pt-12 md:pt-20">
      <header className="flex flex-col items-center text-center">
        <p className="versalitas">{texto.medio}</p>
        <h1 className="mt-3 text-[2.3rem] text-carmin md:text-[3rem]">{texto.titulo}</h1>
        <hr className="filete mt-7" />
      </header>

      <div className="texto-largo mt-12 md:mt-16">
        {parrafos.map((parrafo, indice) =>
          esNumeroDeSeccion(parrafo) ? (
            <h2 className="texto-largo-seccion" key={indice}>
              {parrafo}
            </h2>
          ) : (
            <p key={indice}>{conCursivas(parrafo)}</p>
          ),
        )}
      </div>

      <footer className="mt-16 flex flex-col items-center text-center">
        <hr className="filete" />
        <p className="mt-7 italic">Marta Jiménez Serrano. Publicado en {texto.medio}.</p>
        <p className="mt-6">
          <Link className="versalitas" href="/textos">
            Todos los textos
          </Link>
        </p>
      </footer>
    </article>
  )
}

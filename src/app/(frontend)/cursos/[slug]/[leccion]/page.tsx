import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'

import { BarraSesion } from '@/components/BarraSesion'
import { urlDeVideo, videoConfigurado } from '@/lib/bunny'
import { obtenerBorradorDeCurso, obtenerCurso, obtenerLeccion, tieneAcceso } from '@/lib/cursos'
import { obtenerSesion } from '@/lib/sesion'
import { enVistaPrevia } from '@/lib/vista-previa'

type Props = {
  params: Promise<{ slug: string; leccion: string }>
}

// El contenido depende de quién visita: nunca se guarda en caché ni se indexa.
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Lección',
  robots: { index: false, follow: false },
}

export default async function PaginaLeccion({ params }: Props) {
  const { slug, leccion: idLeccion } = await params
  const vistaPrevia = await enVistaPrevia()
  const curso = vistaPrevia ? await obtenerBorradorDeCurso(slug) : await obtenerCurso(slug)

  if (!curso) notFound()

  // El programa es público: basta para saber si la lección existe y si es de muestra.
  const enPrograma = curso.modulos
    .flatMap((modulo) => modulo.lecciones)
    .find((leccion) => leccion.id === idLeccion)

  if (!enPrograma) notFound()

  const sesion = await obtenerSesion()
  const conAcceso = await tieneAcceso(sesion, curso.id)

  // Sin acceso y sin ser muestra, se vuelve a la página del curso, donde se puede comprar.
  if (!conAcceso && !enPrograma.muestra) redirect(`/cursos/${curso.slug}`)

  const leccion = await obtenerLeccion(slug, idLeccion, { borrador: vistaPrevia })

  if (!leccion) notFound()

  const base = `/cursos/${curso.slug}`
  const video = leccion.video ? urlDeVideo(leccion.video) : undefined
  // Solo se enlaza a otra lección si quien visita puede abrirla.
  const anterior =
    leccion.anterior && (conAcceso || leccion.anterior.muestra) ? leccion.anterior : null
  const siguiente =
    leccion.siguiente && (conAcceso || leccion.siguiente.muestra) ? leccion.siguiente : null

  return (
    <>
      <BarraSesion sesion={sesion} />
      <article className="mx-auto max-w-[46rem] px-6 pt-12 md:pt-16">
        <header className="text-center">
          <p className="versalitas">
            <Link className="enlace-discreto" href={base}>
              {curso.titulo}
            </Link>{' '}
            · {leccion.modulo}
          </p>
          <h1 className="mt-3 text-[2rem] text-carmin md:text-[2.6rem]">{leccion.titulo}</h1>
          <hr className="filete mx-auto mt-7" />
        </header>

        {leccion.video ? (
          <div className="mt-10 md:mt-12">
            {video ? (
              <div className="relative aspect-video border border-tinta bg-tinta">
                <iframe
                  allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 size-full border-0"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  src={video}
                  title={`Vídeo de la lección: ${leccion.titulo}`}
                />
              </div>
            ) : (
              <p className="border border-papel px-6 py-10 text-center italic">
                {videoConfigurado()
                  ? 'El vídeo de esta lección no está disponible ahora mismo.'
                  : 'El vídeo de esta lección estará disponible muy pronto.'}
              </p>
            )}
          </div>
        ) : null}

        {leccion.texto?.root.children.length ? (
          <RichText className="texto-rico mx-auto mt-12 max-w-lectura" data={leccion.texto} />
        ) : null}

        {leccion.pdf ? (
          <p className="mt-12 text-center">
            {/* La descarga comprueba de nuevo el acceso en el servidor. */}
            <a className="boton" download href={leccion.pdf.url}>
              Descargar el PDF
            </a>
          </p>
        ) : null}

        <nav
          aria-label="Lecciones"
          className="mt-16 grid gap-6 border-t border-papel/70 pt-8 md:grid-cols-2"
        >
          <p>
            {anterior ? (
              <>
                <span className="versalitas block">Anterior</span>
                <Link href={`${base}/${anterior.id}`}>{anterior.titulo}</Link>
              </>
            ) : null}
          </p>
          <p className="md:text-right">
            {siguiente ? (
              <>
                <span className="versalitas block">Siguiente</span>
                <Link href={`${base}/${siguiente.id}`}>{siguiente.titulo}</Link>
              </>
            ) : null}
          </p>
        </nav>

        <p className="mt-10 text-center">
          <Link className="versalitas" href={base}>
            Volver al programa
          </Link>
        </p>
      </article>
    </>
  )
}

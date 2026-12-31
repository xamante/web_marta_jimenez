import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { AvisoVistaPrevia } from '@/components/AvisoVistaPrevia'
import { BarraSesion } from '@/components/BarraSesion'
import { FormularioCompra } from '@/components/FormularioCompra'
import { MarcoBlanche } from '@/components/MarcoBlanche'
import { TituloSeccion } from '@/components/TituloSeccion'
import { obtenerBorradorDeCurso, obtenerCurso, tieneAcceso } from '@/lib/cursos'
import { precioLegible } from '@/lib/pagos'
import { obtenerSesion } from '@/lib/sesion'
import { enVistaPrevia } from '@/lib/vista-previa'

type Props = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ compra?: string }>
}

// Depende de la sesión de quien visita y del panel.
export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const curso = await obtenerCurso(slug)

  if (!curso) return {}

  return { title: curso.titulo, description: curso.resumen }
}

export default async function PaginaCurso({ params, searchParams }: Props) {
  const [{ slug }, { compra }] = await Promise.all([params, searchParams])
  const vistaPrevia = await enVistaPrevia()
  const publicado = await obtenerCurso(slug)
  const curso = vistaPrevia ? await obtenerBorradorDeCurso(slug) : publicado

  if (!curso) notFound()

  const sesion = await obtenerSesion()
  const conAcceso = await tieneAcceso(sesion, curso.id)
  const lecciones = curso.modulos.flatMap((modulo) => modulo.lecciones)
  const primera = lecciones.at(0)
  const precio = precioLegible(curso.precio)
  const estaPagina = `/cursos/${curso.slug}`

  return (
    <>
      {vistaPrevia ? (
        <AvisoVistaPrevia
          publicado={Boolean(publicado)}
          salida={`/vista-previa/salir?curso=${curso.slug}`}
          tipo="curso"
        />
      ) : null}
      <BarraSesion sesion={sesion} />

      <article>
        <header className="mx-auto flex max-w-lectura flex-col items-center px-6 pt-12 text-center md:pt-20">
          <p className="versalitas">Curso grabado</p>
          <h1 className="mt-3 text-[2.3rem] text-carmin md:text-[3rem]">{curso.titulo}</h1>
          <hr className="filete mt-7" />
          <p className="mt-7 text-[1.15rem] leading-normal">{curso.resumen}</p>
        </header>

        {curso.portada ? (
          <Image
            alt=""
            className="foto-bn mx-auto mt-12 w-full max-w-[40rem] px-6"
            height={curso.portada.alto}
            priority
            sizes="(min-width: 44rem) 40rem, 100vw"
            src={curso.portada.src}
            width={curso.portada.ancho}
          />
        ) : null}

        <section className="mx-auto mt-12 max-w-[30rem] px-6 md:mt-16">
          <MarcoBlanche>
            <div className="px-8 py-10 text-center md:px-12">
              {conAcceso ? (
                <>
                  <p className="versalitas">
                    {sesion.tipo === 'personal' ? 'Acceso del panel' : 'Ya tienes este curso'}
                  </p>
                  {compra === 'hecha' ? (
                    <p className="mt-4 italic" role="status">
                      Gracias por tu compra. Ya puedes empezar.
                    </p>
                  ) : null}
                  {primera ? (
                    <p className="mt-6">
                      <Link className="boton boton-lleno" href={`${estaPagina}/${primera.id}`}>
                        Ir a las lecciones
                      </Link>
                    </p>
                  ) : (
                    <p className="mt-4 italic">Las lecciones se publicarán muy pronto.</p>
                  )}
                </>
              ) : (
                <>
                  <p className="font-titulo text-[2rem] leading-none [font-variant-numeric:lining-nums]">
                    {precio}
                  </p>
                  <p className="mt-3 text-[0.9rem] italic">
                    Pago único, IVA incluido. Acceso sin fecha de caducidad.
                  </p>

                  {compra === 'hecha' ? (
                    <p className="mt-6" role="status">
                      Gracias. Estamos confirmando el pago: en unos segundos tendrás acceso.{' '}
                      <a href={estaPagina}>Actualizar la página</a>
                    </p>
                  ) : curso.cerrado ? (
                    <p className="mt-6 italic">La venta de este curso está cerrada.</p>
                  ) : sesion.tipo === 'alumno' ? (
                    <div className="mt-8 text-left">
                      {compra === 'cancelada' ? (
                        <p className="mb-6 text-center italic" role="status">
                          No se ha hecho ningún cargo.
                        </p>
                      ) : null}
                      <FormularioCompra curso={curso.slug} precio={precio} />
                    </div>
                  ) : (
                    <>
                      <p className="mt-8">
                        <Link
                          className="boton boton-lleno"
                          href={`/cuenta/registro?destino=${encodeURIComponent(estaPagina)}`}
                        >
                          Crear cuenta y comprar
                        </Link>
                      </p>
                      <p className="mt-5 text-[0.95rem]">
                        ¿Ya tienes cuenta?{' '}
                        <Link href={`/cuenta/entrar?destino=${encodeURIComponent(estaPagina)}`}>
                          Entrar
                        </Link>
                      </p>
                    </>
                  )}
                </>
              )}
            </div>
          </MarcoBlanche>
        </section>

        {curso.descripcion?.root.children.length ? (
          <section className="mx-auto mt-16 max-w-lectura px-6 md:mt-24">
            <RichText className="texto-rico" data={curso.descripcion} />
          </section>
        ) : null}

        {curso.modulos.length ? (
          <section aria-labelledby="programa" className="mx-auto mt-24 max-w-[46rem] px-6 md:mt-32">
            <TituloSeccion id="programa">Programa</TituloSeccion>
            <ol className="space-y-12">
              {curso.modulos.map((modulo, indice) => (
                <li key={`${indice}-${modulo.titulo}`}>
                  <p className="versalitas">Módulo {indice + 1}</p>
                  <h3 className="mt-2 text-[1.5rem]">{modulo.titulo}</h3>
                  <ul className="mt-5 border-t border-papel/70">
                    {modulo.lecciones.map((leccion) => {
                      const abierta = conAcceso || leccion.muestra

                      return (
                        <li
                          className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-b border-papel/70 py-4"
                          key={leccion.id}
                        >
                          <p>
                            {abierta ? (
                              <Link href={`${estaPagina}/${leccion.id}`}>{leccion.titulo}</Link>
                            ) : (
                              leccion.titulo
                            )}
                          </p>
                          <p className="versalitas">
                            {[
                              leccion.muestra && !conAcceso ? 'Muestra abierta' : '',
                              leccion.duracion,
                            ]
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                        </li>
                      )
                    })}
                  </ul>
                </li>
              ))}
            </ol>
          </section>
        ) : null}
      </article>
    </>
  )
}

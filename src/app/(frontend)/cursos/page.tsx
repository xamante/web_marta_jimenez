import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { BarraSesion } from '@/components/BarraSesion'
import { CabeceraPagina } from '@/components/CabeceraPagina'
import { MarcoBlanche } from '@/components/MarcoBlanche'
import { obtenerCursos } from '@/lib/cursos'
import { precioLegible } from '@/lib/pagos'
import { obtenerSesion } from '@/lib/sesion'

export const metadata: Metadata = {
  title: 'Cursos',
  description: 'Cursos de escritura creativa de Marta Jiménez Serrano.',
}

// Lee del panel en cada visita (con caché).
export const dynamic = 'force-dynamic'

export default async function Cursos() {
  const [cursos, sesion] = await Promise.all([obtenerCursos(), obtenerSesion()])

  return (
    <>
      <BarraSesion sesion={sesion} />
      <CabeceraPagina etiqueta="Escritura creativa" titulo="Cursos">
        {cursos.length ? (
          <p>
            Cursos grabados, con vídeo y texto, para seguir a tu ritmo y sin fecha de caducidad.
          </p>
        ) : null}
      </CabeceraPagina>

      <section className="mx-auto mt-16 max-w-[46rem] px-6 md:mt-20">
        {cursos.length ? (
          <ul className="space-y-10">
            {cursos.map((curso) => (
              <li key={curso.slug}>
                <MarcoBlanche>
                  <Link
                    className="block px-9 py-12 text-center text-tinta no-underline md:px-16 md:py-14"
                    href={`/cursos/${curso.slug}`}
                  >
                    {curso.portada ? (
                      <Image
                        alt=""
                        className="foto-bn mx-auto mb-8 w-full max-w-[24rem]"
                        height={curso.portada.alto}
                        sizes="(min-width: 40rem) 24rem, 80vw"
                        src={curso.portada.src}
                        width={curso.portada.ancho}
                      />
                    ) : null}
                    <p className="versalitas">
                      {curso.cerrado ? 'Venta cerrada' : 'Curso grabado'}
                    </p>
                    <h2 className="mt-4 text-[1.7rem] text-carmin md:text-[2rem]">
                      {curso.titulo}
                    </h2>
                    <p className="mx-auto mt-5 max-w-[28rem]">{curso.resumen}</p>
                    <p className="mt-6 font-titulo text-[1.4rem] [font-variant-numeric:lining-nums]">
                      {precioLegible(curso.precio)}
                    </p>
                    <p className="versalitas mt-6 text-carmin">Ver el curso</p>
                  </Link>
                </MarcoBlanche>
              </li>
            ))}
          </ul>
        ) : (
          <MarcoBlanche>
            <div className="px-9 py-14 text-center md:px-16 md:py-20">
              <p className="versalitas">Muy pronto</p>
              <h2 className="mt-4 text-[1.7rem] text-carmin md:text-[2rem]">Cursos de escritura</h2>
              <p className="mx-auto mt-5 max-w-[26rem]">
                Cursos grabados, con vídeo y texto, para seguir a tu ritmo. Esta página se abrirá en
                cuanto esté listo el primero.
              </p>
            </div>
          </MarcoBlanche>
        )}

        <p className="mt-12 text-center">
          <Link className="versalitas" href="/cuenta">
            Mi cuenta
          </Link>
        </p>
      </section>
    </>
  )
}

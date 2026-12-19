import Image from 'next/image'
import Link from 'next/link'

import { ListaAgenda } from '@/components/ListaAgenda'
import { MarcoBlanche } from '@/components/MarcoBlanche'
import { TarjetaLibro } from '@/components/TarjetaLibro'
import { TituloSeccion } from '@/components/TituloSeccion'
import { obtenerAgenda, obtenerLibros } from '@/lib/datos'

// Lee del panel en cada visita (con caché), así la agenda y los libros están siempre al día.
export const dynamic = 'force-dynamic'

export default async function Inicio() {
  const [libros, agenda] = await Promise.all([obtenerLibros(), obtenerAgenda()])
  const proximos = agenda.slice(0, 3)

  return (
    <>
      {/* Portada: la presentación de la autora con su foto. */}
      <section className="aparecer mx-auto grid max-w-pagina items-center gap-10 px-6 pt-10 md:grid-cols-[2fr_3fr] md:gap-16 md:pt-16">
        <Image
          alt="Marta Jiménez Serrano en su despacho, apoyada sobre una pila de libros"
          className="foto-bn mx-auto w-full max-w-[22rem] md:max-w-none"
          height={1500}
          priority
          sizes="(min-width: 48rem) 26rem, 22rem"
          src="/img/marta/despacho.jpg"
          width={1125}
        />
        <div className="mx-auto max-w-lectura text-center md:text-left">
          <h1 className="text-[2.3rem] leading-[1.1] text-carmin md:text-[3rem]">
            Marta Jiménez Serrano
          </h1>
          <hr className="filete mx-auto mt-6 md:mx-0" />
          <p className="mt-8 text-[1.15rem] leading-relaxed md:text-[1.25rem]">
            Marta Jiménez Serrano (Madrid, 1990) es autora del poemario <em>La edad ligera</em>, de
            la novela <em>Los nombres propios</em>, del libro de relatos <em>No todo el mundo</em> y
            de <em>Oxígeno</em>. <em>Un matrimonio</em> (Alfaguara, 2027) es su último libro.
          </p>
          <p className="mt-6">
            Su obra ha sido traducida al italiano, al portugués y al turco. Vive en Madrid, donde
            imparte clases de escritura creativa.
          </p>
          <p className="mt-8">
            <Link className="versalitas" href="/sobre-mi">
              Sobre mí
            </Link>
          </p>
        </div>
      </section>

      {/* Libros */}
      <section aria-labelledby="libros" className="mx-auto mt-24 max-w-pagina px-6 md:mt-32">
        <TituloSeccion id="libros">Libros</TituloSeccion>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-8">
          {libros.map((libro) => (
            <li key={libro.slug}>
              <TarjetaLibro libro={libro} />
            </li>
          ))}
        </ul>
        <p className="mt-12 text-center">
          <Link className="versalitas" href="/libros">
            Todos los libros y traducciones
          </Link>
        </p>
      </section>

      {/* Agenda */}
      <section aria-labelledby="agenda" className="mx-auto mt-24 max-w-[46rem] px-6 md:mt-32">
        <TituloSeccion id="agenda">Agenda</TituloSeccion>
        {proximos.length ? (
          <ListaAgenda eventos={proximos} />
        ) : (
          <p className="text-center italic">No hay citas anunciadas por ahora.</p>
        )}
        <p className="mt-10 text-center">
          <Link className="versalitas" href="/agenda">
            Ver la agenda
          </Link>
        </p>
      </section>

      {/* Cursos */}
      <section aria-labelledby="cursos" className="mx-auto mt-24 max-w-[46rem] px-6 md:mt-32">
        <TituloSeccion id="cursos">Cursos</TituloSeccion>
        <MarcoBlanche>
          <div className="px-9 py-14 text-center md:px-16 md:py-16">
            <p className="versalitas">Escritura creativa</p>
            <h3 className="mt-4 text-[1.7rem] text-carmin md:text-[2rem]">Cursos de escritura</h3>
            <p className="mx-auto mt-5 max-w-[26rem]">
              Cursos grabados, con vídeo y texto, para seguir a tu ritmo. Muy pronto en esta página.
            </p>
          </div>
        </MarcoBlanche>
      </section>
    </>
  )
}

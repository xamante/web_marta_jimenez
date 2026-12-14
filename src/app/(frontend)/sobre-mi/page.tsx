import type { Metadata } from 'next'
import Image from 'next/image'

import { CabeceraPagina } from '@/components/CabeceraPagina'
import { FormularioContacto } from '@/components/FormularioContacto'
import { TituloSeccion } from '@/components/TituloSeccion'

export const metadata: Metadata = {
  title: 'Sobre mí',
  description:
    'Biografía de Marta Jiménez Serrano (Madrid, 1990), autora de Un matrimonio, Oxígeno, No todo el mundo, Los nombres propios y La edad ligera.',
}

export default function SobreMi() {
  return (
    <>
      <CabeceraPagina titulo="Sobre mí" />

      <section className="mx-auto mt-16 grid max-w-pagina gap-12 px-6 md:mt-20 md:grid-cols-[2fr_3fr] md:gap-20">
        <div className="mx-auto w-full max-w-[22rem] md:max-w-none">
          <Image
            alt="Retrato en primer plano de Marta Jiménez Serrano"
            className="foto-bn md:sticky md:top-10"
            height={1500}
            priority
            sizes="(min-width: 48rem) 26rem, 22rem"
            src="/img/marta/primer-plano-1.jpg"
            width={1125}
          />
        </div>

        <div className="mx-auto w-full max-w-lectura space-y-6">
          <p className="text-[1.15rem] leading-normal">
            Marta Jiménez Serrano (Madrid, 1990) es licenciada en Filología Hispánica y máster en
            Estudios Literarios y Letras Modernas. Es autora del poemario <em>La edad ligera</em>{' '}
            (2021), que fue accésit del Premio Adonáis 2020; de la novela{' '}
            <em>Los nombres propios</em> (2021), que resultó finalista del premio Premier Roman de
            Chambéry y fue seleccionada por <em>El Cultural</em> como uno de los mejores debuts del
            año; del libro de relatos <em>No todo el mundo</em> (2023), que obtuvo el Premio
            Nollegiu 2023 y fue finalista del Premio de las Librerías de Madrid y del Premio de
            Literatura Open Bank de <em>Vanity Fair</em>, además de ser elegido como uno de los
            libros del año por medios como <em>Babelia</em>, Cadena SER y RTVE; y de la novela de no
            ficción <em>Oxígeno</em> (Alfaguara, 2026), que obtuvo el premio Un año de libros de El
            Corte Inglés y fue seleccionada uno de los mejores libros del año por medios como{' '}
            <em>Forbes</em> o <em>La Lectura</em>. Su obra ha sido traducida al italiano, al
            portugués y al turco.
          </p>
          <p>
            Ha trabajado como columnista en <em>La Lectura</em> (<em>El Mundo</em>) y como
            colaboradora del programa de televisión <em>Ovejas eléctricas</em> (TVE), y ha conducido
            secciones literarias de radio en RNE y en Cadena SER.
          </p>
          <p>
            Obtuvo la beca de la residencia de escritores de la Cité des Arts (París) y fue
            seleccionada por la FIL Guadalajara como una de las mejores autoras menores de cuarenta
            años en su lista «26 en el 26». Actualmente vive en Madrid, donde imparte clases de
            escritura creativa.
          </p>
          <p>
            <em>Un matrimonio</em> (Alfaguara, 2027) es su último libro.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-24 grid max-w-pagina gap-6 px-6 sm:grid-cols-2 md:mt-32 md:gap-8">
        <Image
          alt="Marta Jiménez Serrano vista desde arriba, sobre un suelo de baldosas en damero"
          className="foto-bn"
          height={1333}
          sizes="(min-width: 40rem) 50vw, 100vw"
          src="/img/marta/cenital.jpg"
          width={2000}
        />
        <Image
          alt="Marta Jiménez Serrano de pie en una calle, sonriendo"
          className="foto-bn"
          height={1333}
          sizes="(min-width: 40rem) 50vw, 100vw"
          src="/img/marta/frontal-2.jpg"
          width={2000}
        />
      </section>

      <section
        aria-labelledby="contacto"
        className="mx-auto mt-24 max-w-[36rem] scroll-mt-10 px-6 md:mt-32"
      >
        <TituloSeccion id="contacto">Contacto</TituloSeccion>
        <p className="mb-10 text-center">
          Representación: Ella Sher Literary Agency,{' '}
          <a href="mailto:ella@ellasher.com">ella@ellasher.com</a>
        </p>
        <FormularioContacto />
      </section>
    </>
  )
}

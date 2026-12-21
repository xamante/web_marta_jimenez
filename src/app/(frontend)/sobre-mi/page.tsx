import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Image from 'next/image'

import { CabeceraPagina } from '@/components/CabeceraPagina'
import { FormularioContacto } from '@/components/FormularioContacto'
import { TituloSeccion } from '@/components/TituloSeccion'
import { obtenerBiografia } from '@/lib/datos'

export const metadata: Metadata = {
  title: 'Sobre mí',
  description:
    'Biografía de Marta Jiménez Serrano (Madrid, 1990), autora de Un matrimonio, Oxígeno, No todo el mundo, Los nombres propios y La edad ligera.',
}

// La biografía se lee del panel en cada visita (con caché).
export const dynamic = 'force-dynamic'

export default async function SobreMi() {
  const biografia = await obtenerBiografia()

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

        {/* Se edita en el panel, en «Biografía». */}
        <RichText className="mx-auto w-full max-w-lectura [&>p+p]:mt-6" data={biografia.completa} />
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

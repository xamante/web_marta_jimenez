import type { Metadata } from 'next'

import { ListaAgenda } from '@/components/ListaAgenda'
import { MarcoBlanche } from '@/components/MarcoBlanche'
import { TarjetaLibro } from '@/components/TarjetaLibro'
import { TituloSeccion } from '@/components/TituloSeccion'
import { eventosDeMuestra } from '@/content/muestra'
import { obtenerLibros } from '@/lib/datos'

export const metadata: Metadata = {
  title: 'Sistema de diseño',
  robots: { index: false },
}

const colores = [
  {
    nombre: 'Marfil',
    hex: '#F9EFDD',
    clase: 'bg-marfil',
    uso: 'Fondo de toda la web.',
  },
  {
    nombre: 'Negro tinta',
    hex: '#26211F',
    clase: 'bg-tinta',
    uso: 'Texto de lectura y filete exterior. Contraste 13,9:1.',
  },
  {
    nombre: 'Rojo carmín',
    hex: '#A52B31',
    clase: 'bg-carmin',
    uso: 'Títulos de obra, enlaces y botones. Contraste 6,2:1.',
  },
  {
    nombre: 'Beige papel',
    hex: '#B3A28A',
    clase: 'bg-papel',
    uso: 'Filetes y bordes. Nunca lleva texto: contraste 2,2:1.',
  },
]

// Las tarjetas de ejemplo usan los libros del panel.
export const dynamic = 'force-dynamic'

export default async function Sistema() {
  const libros = await obtenerLibros()

  return (
    <div className="mx-auto max-w-pagina px-6 pt-12 md:pt-20">
      <header className="mx-auto max-w-lectura text-center">
        <p className="versalitas">Guía interna</p>
        <h1 className="mt-3 text-[2.5rem] text-carmin md:text-[3.3rem]">Sistema de diseño</h1>
        <p className="mt-6">
          Las piezas con las que se compone la web: color, tipografía y componentes. Todas las
          páginas se construyen con ellas.
        </p>
      </header>

      <section className="mt-24">
        <TituloSeccion>Color</TituloSeccion>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {colores.map((color) => (
            <li key={color.hex}>
              <div className={`h-32 border border-tinta/20 ${color.clase}`} />
              <h3 className="mt-4 text-[1.15rem]">{color.nombre}</h3>
              <p className="versalitas mt-1">{color.hex}</p>
              <p className="mt-2 text-[0.9rem]">{color.uso}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-24">
        <TituloSeccion>Tipografía</TituloSeccion>
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <p className="versalitas">Títulos · Bodoni Moda</p>
            <p className="mt-4 font-titulo text-[3rem] leading-none text-carmin">Un matrimonio</p>
            <p className="mt-4 font-titulo text-[1.2rem] uppercase tracking-[0.12em]">
              Marta Jiménez Serrano
            </p>
            <p className="mt-4 font-titulo text-[2rem] italic leading-none">mjs</p>
          </div>
          <div>
            <p className="versalitas">Lectura · EB Garamond</p>
            <p className="mt-4">
              Luminosa y emocionante, <em>Los nombres propios</em> es una indagación sobre la
              identidad y la relación que establecemos con el mundo que nos rodea. ¿Quién es
              Belaundia Fu?, nos preguntamos, aunque la pregunta verdaderamente importante es:
              ¿quién es Marta?
            </p>
            <p className="versalitas mt-6">Versalitas · menú, fechas y botones · 21 ene 2027</p>
            <p className="mt-4">
              Un <a href="#enlace">enlace dentro del texto</a> va en carmín y subrayado fino.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-24">
        <TituloSeccion>Marco Blanche y botones</TituloSeccion>
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <MarcoBlanche>
            <div className="px-9 py-14 text-center">
              <p className="versalitas">Etiqueta</p>
              <h3 className="mt-4 text-[1.7rem] text-carmin">Título en carmín</h3>
              <p className="mt-4 italic">Filete negro y doble filete rojo.</p>
            </div>
          </MarcoBlanche>
          <div>
            <div className="flex flex-wrap items-center gap-4">
              <a className="boton boton-lleno" href="#boton">
                Botón principal
              </a>
              <a className="boton" href="#boton">
                Botón secundario
              </a>
            </div>
            <p className="versalitas mt-10">Filete de sección</p>
            <hr className="filete mt-3" />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-[46rem]">
        <TituloSeccion>Agenda</TituloSeccion>
        <ListaAgenda eventos={eventosDeMuestra} />
      </section>

      <section className="mt-24">
        <TituloSeccion>Libro</TituloSeccion>
        <ul className="mx-auto grid max-w-[34rem] grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3">
          {libros.slice(0, 3).map((libro) => (
            <li key={libro.slug}>
              <TarjetaLibro libro={libro} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

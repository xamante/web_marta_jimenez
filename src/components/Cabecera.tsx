import Link from 'next/link'

import { EnlaceMenu } from '@/components/EnlaceMenu'

const enlaces = [
  { href: '/libros', texto: 'Libros' },
  { href: '/agenda', texto: 'Agenda' },
  { href: '/cursos', texto: 'Cursos' },
  { href: '/textos', texto: 'Textos' },
  { href: '/television-y-radio', texto: 'Televisión y radio' },
  { href: '/sobre-mi', texto: 'Sobre mí' },
]

export function Cabecera() {
  return (
    <header className="border-b border-papel/60">
      <div className="mx-auto flex max-w-pagina flex-col items-center gap-3 px-6 py-5 min-[72rem]:flex-row min-[72rem]:justify-between md:py-6">
        <Link
          className="enlace-discreto font-titulo text-[0.95rem] uppercase tracking-[0.14em]"
          href="/"
        >
          Marta Jiménez Serrano
        </Link>
        {/* Junto al nombre solo cuando cabe en una fila; si no, centrado debajo. */}
        <nav aria-label="Principal">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 md:gap-x-7">
            {enlaces.map((enlace) => (
              <li className="whitespace-nowrap" key={enlace.href}>
                <EnlaceMenu href={enlace.href}>{enlace.texto}</EnlaceMenu>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

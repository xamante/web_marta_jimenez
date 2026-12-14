import Link from 'next/link'

const enlaces = [
  { href: '/#libros', texto: 'Libros' },
  { href: '/#agenda', texto: 'Agenda' },
  { href: '/#cursos', texto: 'Cursos' },
  { href: '/textos', texto: 'Textos' },
  { href: '/charlas', texto: 'Charlas' },
  { href: '/sobre-mi', texto: 'Sobre mí' },
]

export function Cabecera() {
  return (
    <header className="border-b border-papel/60">
      <div className="mx-auto flex max-w-pagina flex-col items-center gap-3 px-6 py-5 md:flex-row md:justify-between md:py-6">
        <Link
          className="enlace-discreto font-titulo text-[0.95rem] uppercase tracking-[0.14em]"
          href="/"
        >
          Marta Jiménez Serrano
        </Link>
        <nav aria-label="Principal">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 md:gap-x-7">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <Link className="versalitas enlace-discreto" href={enlace.href}>
                  {enlace.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

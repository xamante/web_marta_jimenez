import Link from 'next/link'

export function Pie() {
  return (
    <footer className="mt-24 border-t border-papel/60">
      <div className="mx-auto flex max-w-pagina flex-col items-center gap-6 px-6 py-12 text-center">
        <p aria-hidden="true" className="font-titulo text-3xl italic leading-none">
          mjs
        </p>
        <p className="text-[0.9rem]">
          Representación: Ella Sher Literary Agency,{' '}
          <a href="mailto:ella@ellasher.com">ella@ellasher.com</a>
        </p>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1">
          <li>
            <Link className="versalitas enlace-discreto" href="/aviso-legal">
              Aviso legal
            </Link>
          </li>
          <li>
            <Link className="versalitas enlace-discreto" href="/privacidad">
              Privacidad
            </Link>
          </li>
          <li>
            <Link className="versalitas enlace-discreto" href="/cookies">
              Cookies
            </Link>
          </li>
        </ul>
        <p className="versalitas">© {new Date().getFullYear()} Marta Jiménez Serrano</p>
      </div>
    </footer>
  )
}

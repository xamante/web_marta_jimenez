import Link from 'next/link'

export function Pie() {
  return (
    <footer className="mt-24 border-t border-papel/60 md:mt-32">
      <div className="mx-auto flex max-w-pagina flex-col items-center gap-6 px-6 py-12 text-center">
        <p aria-hidden="true" className="font-titulo text-3xl italic leading-none">
          mjs
        </p>
        <p className="text-[0.9rem]">
          Representación: Ella Sher Literary Agency,{' '}
          <a href="mailto:ella@ellasher.com">ella@ellasher.com</a>
        </p>
        <p className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          <Link className="versalitas enlace-discreto" href="/sobre-mi#contacto">
            Contacto
          </Link>
          <Link className="versalitas enlace-discreto" href="/cuenta">
            Mi cuenta
          </Link>
        </p>
        <p className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-[0.85rem]">
          <Link className="enlace-discreto" href="/aviso-legal">
            Aviso legal
          </Link>
          <Link className="enlace-discreto" href="/privacidad">
            Privacidad
          </Link>
          <Link className="enlace-discreto" href="/condiciones">
            Condiciones de compra
          </Link>
        </p>
        <p className="versalitas">© {new Date().getFullYear()} Marta Jiménez Serrano</p>
      </div>
    </footer>
  )
}

'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

/** Enlace del menú principal, marcado cuando corresponde a la sección actual. */
export function EnlaceMenu({ href, children }: { href: string; children: React.ReactNode }) {
  const ruta = usePathname()
  const activo = ruta === href || ruta.startsWith(`${href}/`)

  return (
    <Link
      aria-current={activo ? 'page' : undefined}
      className="versalitas enlace-discreto"
      href={href}
    >
      {children}
    </Link>
  )
}

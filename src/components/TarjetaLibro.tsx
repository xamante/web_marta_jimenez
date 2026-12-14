import Image from 'next/image'
import Link from 'next/link'

import type { Libro } from '@/lib/tipos'

export function TarjetaLibro({ libro, prioridad = false }: { libro: Libro; prioridad?: boolean }) {
  return (
    <Link className="group block text-center no-underline" href={`/libros/${libro.slug}`}>
      {libro.portada ? (
        <Image
          alt={`Cubierta de ${libro.titulo}`}
          className="portada transition-transform duration-300 group-hover:-translate-y-1"
          height={libro.portada.alto}
          priority={prioridad}
          sizes="(min-width: 64rem) 12rem, (min-width: 40rem) 30vw, 44vw"
          src={libro.portada.src}
          width={libro.portada.ancho}
        />
      ) : null}
      <h3 className="mt-5 text-[1.15rem] text-carmin">{libro.titulo}</h3>
      <p className="mt-1 text-[0.9rem] italic text-tinta">
        {[libro.editorial, libro.anio].filter(Boolean).join(', ')}
      </p>
    </Link>
  )
}

import Link from 'next/link'

export type Pieza = {
  titulo: string
  /** Texto corto a la izquierda: medio, fecha o año. */
  etiqueta?: string
  descripcion?: string
  url?: string
  /** Texto del enlace, por ejemplo «Leer» o «Ver vídeo». */
  accion?: string
}

/**
 * Lista tipográfica de piezas enlazadas: textos, charlas o colaboraciones.
 * Misma construcción que la agenda, con filetes en beige entre filas.
 */
export function ListaPiezas({ piezas }: { piezas: Pieza[] }) {
  const conEtiqueta = piezas.some((pieza) => pieza.etiqueta)

  return (
    <ul className="border-t border-papel/70">
      {piezas.map((pieza) => (
        <li
          className={`grid items-baseline gap-x-8 gap-y-1 border-b border-papel/70 py-5 ${
            conEtiqueta ? 'md:grid-cols-[8rem_1fr_auto]' : 'md:grid-cols-[1fr_auto]'
          }`}
          key={`${pieza.titulo}-${pieza.etiqueta ?? ''}`}
        >
          {conEtiqueta ? <p className="versalitas">{pieza.etiqueta}</p> : null}
          <div>
            <h3 className="text-[1.25rem]">{pieza.titulo}</h3>
            {pieza.descripcion ? <p className="mt-1 italic">{pieza.descripcion}</p> : null}
          </div>
          {pieza.url ? <EnlacePieza pieza={pieza} url={pieza.url} /> : null}
        </li>
      ))}
    </ul>
  )
}

/** Las direcciones internas se abren en la misma pestaña; las externas, en una nueva. */
function EnlacePieza({ pieza, url }: { pieza: Pieza; url: string }) {
  const contenido = (
    <>
      {pieza.accion ?? 'Abrir'}
      <span className="sr-only">: {pieza.titulo}</span>
    </>
  )
  const className = 'versalitas mt-2 md:mt-0'

  return url.startsWith('/') ? (
    <Link className={className} href={url}>
      {contenido}
    </Link>
  ) : (
    <a className={className} href={url} rel="noopener noreferrer" target="_blank">
      {contenido}
    </a>
  )
}

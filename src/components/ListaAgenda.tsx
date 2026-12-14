export type Evento = {
  /** Fecha y hora en formato ISO 8601. */
  fecha: string
  titulo: string
  ciudad: string
  lugar: string
  enlace?: string
}

const zona = 'Europe/Madrid'
const formatoDia = new Intl.DateTimeFormat('es-ES', { day: 'numeric', timeZone: zona })
const formatoMes = new Intl.DateTimeFormat('es-ES', { month: 'short', timeZone: zona })
const formatoAnio = new Intl.DateTimeFormat('es-ES', { year: 'numeric', timeZone: zona })
const formatoHora = new Intl.DateTimeFormat('es-ES', {
  hour: 'numeric',
  minute: '2-digit',
  timeZone: zona,
})

export function ListaAgenda({ eventos }: { eventos: Evento[] }) {
  return (
    <ol className="border-t border-papel/70">
      {eventos.map((evento) => {
        const fecha = new Date(evento.fecha)
        const mes = formatoMes.format(fecha).replace('.', '')

        return (
          <li
            className="grid grid-cols-[4.5rem_1fr] items-baseline gap-x-5 border-b border-papel/70 py-5 md:grid-cols-[7rem_1fr_auto] md:gap-x-8"
            key={`${evento.fecha}-${evento.titulo}`}
          >
            <time className="flex flex-col" dateTime={evento.fecha}>
              <span className="font-titulo text-[2rem] leading-none text-carmin [font-variant-numeric:lining-nums]">
                {formatoDia.format(fecha)}
              </span>
              <span className="versalitas mt-1">
                {mes} {formatoAnio.format(fecha)}
              </span>
            </time>
            <div>
              <h3 className="text-[1.25rem]">{evento.titulo}</h3>
              <p className="mt-1 italic">
                {evento.ciudad}, {evento.lugar}, {formatoHora.format(fecha)} h
              </p>
            </div>
            {evento.enlace ? (
              <a
                className="versalitas col-start-2 mt-2 md:col-start-3 md:mt-0"
                href={evento.enlace}
                rel="noopener noreferrer"
                target="_blank"
              >
                Más información
                <span className="sr-only">: {evento.titulo}</span>
              </a>
            ) : null}
          </li>
        )
      })}
    </ol>
  )
}

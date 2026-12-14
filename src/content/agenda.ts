import type { Evento } from '@/components/ListaAgenda'

/**
 * Agenda. De momento solo contiene lo que había en la web anterior;
 * en la fase del panel pasará a gestionarse desde Payload.
 */
export const eventos: Evento[] = [
  {
    fecha: '2025-10-21T19:00:00+02:00',
    titulo: 'La adolescencia en la literatura, con Guillermo Aguirre',
    ciudad: 'Bilbao',
    lugar: 'Biblioteca de Bidebarrieta',
    enlace: 'https://bilbaokultura.eus/es/bidebarrieta-kulturgunea/',
  },
]

/** Eventos que aún no han pasado, del más cercano al más lejano. */
export function proximosEventos(ahora = new Date()): Evento[] {
  return eventos
    .filter((evento) => new Date(evento.fecha) >= ahora)
    .sort((a, b) => a.fecha.localeCompare(b.fecha))
}

/** Eventos ya celebrados, del más reciente al más antiguo. */
export function eventosPasados(ahora = new Date()): Evento[] {
  return eventos
    .filter((evento) => new Date(evento.fecha) < ahora)
    .sort((a, b) => b.fecha.localeCompare(a.fecha))
}

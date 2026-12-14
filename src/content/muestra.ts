import type { Evento } from '@/components/ListaAgenda'

/**
 * Eventos de ejemplo para enseñar el componente de agenda.
 * No son citas reales: se sustituyen por la agenda de Marta en la fase del panel.
 */
export const eventosDeMuestra: Evento[] = [
  {
    fecha: '2027-01-21T19:00:00+01:00',
    titulo: 'Título del encuentro',
    ciudad: 'Madrid',
    lugar: 'Nombre de la librería',
  },
  {
    fecha: '2027-02-04T19:30:00+01:00',
    titulo: 'Conversación con otra autora',
    ciudad: 'Barcelona',
    lugar: 'Nombre del espacio',
  },
  {
    fecha: '2027-02-18T18:00:00+01:00',
    titulo: 'Club de lectura',
    ciudad: 'Bilbao',
    lugar: 'Nombre de la biblioteca',
  },
]

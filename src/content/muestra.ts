import type { Evento } from '@/lib/tipos'

/**
 * Eventos de ejemplo para enseñar el componente de agenda.
 * No son citas reales: solo se usan en la página `/sistema`.
 */
export const eventosDeMuestra: Evento[] = [
  {
    fecha: '2027-01-21T19:00:00+01:00',
    zona: 'Europe/Madrid',
    titulo: 'Título del encuentro',
    ciudad: 'Madrid',
    lugar: 'Nombre de la librería',
  },
  {
    fecha: '2027-02-04T19:30:00+01:00',
    zona: 'Europe/Madrid',
    titulo: 'Conversación con otra autora',
    ciudad: 'Barcelona',
    lugar: 'Nombre del espacio',
  },
  {
    fecha: '2027-02-18T18:00:00+01:00',
    zona: 'Europe/Madrid',
    titulo: 'Club de lectura',
    ciudad: 'Bilbao',
    lugar: 'Nombre de la biblioteca',
  },
]

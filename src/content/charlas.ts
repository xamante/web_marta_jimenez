/** Charlas, presentaciones y medios, copiados de la web anterior. */
export type Charla = {
  titulo: string
  /** Fecha en formato ISO (solo día), cuando se conoce. */
  fecha?: string
  /** Texto que se muestra en lugar de la fecha cuando no se conoce el día. */
  etiquetaFecha?: string
  descripcion?: string
  url: string
}

export const charlas: Charla[] = [
  {
    titulo: 'Presentación de «Oxígeno» en Espacio Fundación Telefónica',
    etiquetaFecha: '2026',
    descripcion: 'En conversación con Nerea Pérez de las Heras.',
    url: 'https://www.youtube.com/watch?v=071j0yk0KeE',
  },
  {
    titulo: 'Club de lectura: «No todo el mundo»',
    fecha: '2024-02-14',
    descripcion: 'Invitada al espacio literario del mes de febrero de 2024 en Ámbito Cultural.',
    url: 'https://www.youtube.com/watch?v=I87VAneziXw',
  },
  {
    titulo: 'Vermuth Zarro con Zahara',
    fecha: '2024-01-31',
    descripcion:
      'Vermuts literarios organizados por Fnac Callao. Plantea preguntas interesantes sobre la autoficción o la creación de personajes.',
    url: 'https://www.youtube.com/watch?v=-JBQmhJt8TQ',
  },
  {
    titulo: 'Podcast Live con Manuel Jabois',
    fecha: '2023-12-19',
    descripcion: 'Nota al pie, el club de lectura de Openbank by Vanity Fair.',
    url: 'https://www.youtube.com/watch?v=PM0o5FRjbTQ',
  },
  {
    titulo: 'Presentación de «No todo el mundo» en Espacio Fundación Telefónica',
    fecha: '2023-03-21',
    descripcion: 'Conversación con la artista Coco Dávez sobre el amor contemporáneo.',
    url: 'https://www.youtube.com/watch?v=TgJLOGKy73U',
  },
  {
    titulo: 'Presentación de «Los nombres propios» en Espacio Fundación Telefónica',
    fecha: '2022-04-11',
    descripcion: 'En conversación con la escritora Elvira Lindo.',
    url: 'https://www.youtube.com/watch?v=nul6iNqqFU4',
  },
]

export const television = {
  titulo: 'Ovejas eléctricas',
  medio: 'RTVE',
  parrafos: [
    'Creado y dirigido por José Antonio Pérez Ledo y presentado por Berto Romero, Ovejas eléctricas es un viaje a las historias de ficción de todos los tiempos. Un programa sobre narrativa distinto, desenfadado y lleno de sorpresas, donde tienen cabida todo tipo de formatos: libros, series, películas, cómics o videojuegos.',
    'Sus diez ediciones están dedicadas a otras tantas historias que nos electrizan: guerra, infidelidades, infancia, robos, lugares inventados, crímenes, monstruos, naufragios, distopías y familia.',
  ],
  url: 'https://www.rtve.es/play/videos/ovejas-electricas/',
}

/**
 * Televisión y radio: programas en los que participa o ha participado Marta.
 *
 * Para añadir un programa de radio, copia un bloque de ejemplo dentro de `radio`.
 * La sección «Radio» aparece sola en la web en cuanto la lista tiene algún programa.
 */
export type Programa = {
  titulo: string
  /** Cadena o emisora: RTVE, RNE, Cadena SER… */
  medio: string
  /** Una o dos frases. Opcional. */
  descripcion?: string
  url: string
}

export const television = {
  titulo: 'Ovejas eléctricas',
  medio: 'RTVE',
  parrafos: [
    'Creado y dirigido por José Antonio Pérez Ledo y presentado por Berto Romero, Ovejas eléctricas es un viaje a las historias de ficción de todos los tiempos. Un programa sobre narrativa distinto, desenfadado y lleno de sorpresas, donde tienen cabida todo tipo de formatos: libros, series, películas, cómics o videojuegos.',
    'Sus diez ediciones están dedicadas a otras tantas historias que nos electrizan: guerra, infidelidades, infancia, robos, lugares inventados, crímenes, monstruos, naufragios, distopías y familia.',
  ],
  url: 'https://www.rtve.es/play/videos/ovejas-electricas/',
  accion: 'Ver en RTVE',
}

export const radio: Programa[] = [
  // Ejemplo:
  // {
  //   titulo: 'Nombre del programa',
  //   medio: 'RNE',
  //   descripcion: 'De qué va, en una frase.',
  //   url: 'https://…',
  // },
]

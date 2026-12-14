/**
 * Artículos y relatos, copiados de la web anterior.
 *
 * Los textos marcados con `alojadoEnWebAnterior` se leían completos en la web
 * anterior. Hasta que se migren a esta, el enlace apunta a su dirección antigua.
 */
export type Texto = {
  titulo: string
  medio: string
  descripcion?: string
  url: string
  alojadoEnWebAnterior?: boolean
}

const webAnterior = 'https://martajimenezserrano.com'

export const columnasElMundo: Texto[] = [
  'Morir de literalidad|morir-de-literalidad',
  'El escritor soy yo|el-escritor-soy-yo',
  'Érase una vez en el mundo|erase-una-vez-en-el-mundo',
  'La agenda de papel|la-agenda-de-papel',
  'Segunda mamá|segunda-mama',
  'Usos amorosos del siglo XXI|usos-amorosos-del-siglo-xxi',
].map((linea) => {
  const [titulo, slug] = linea.split('|')

  return {
    titulo,
    medio: 'El Mundo',
    url: `${webAnterior}/${slug}/`,
    alojadoEnWebAnterior: true,
  }
})

export const urlAutoraElMundo = 'https://www.elmundo.es/autor/marta-jimenez-serrano.html'

export const relatos: Texto[] = [
  {
    titulo: 'Dicen que son novios',
    medio: 'La Lectura',
    descripcion: 'Un relato de verano para La Lectura.',
    url: `${webAnterior}/dicen-que-son-novios/`,
    alojadoEnWebAnterior: true,
  },
  {
    titulo: 'Cronología',
    medio: 'El Cultural',
    descripcion: 'Un cuento inédito. Una historia de infidelidad en pleno verano.',
    url: 'https://www.elespanol.com/el-cultural/letras/20230806/cronologia-cuento-inedito-marta-jimenez-serrano/783671764_0.html',
  },
  {
    titulo: 'María',
    medio: 'S Moda',
    url: `${webAnterior}/maria/`,
    alojadoEnWebAnterior: true,
  },
  {
    titulo: 'La vida deseada',
    medio: 'Telva',
    url: `${webAnterior}/la-vida-deseada/`,
    alojadoEnWebAnterior: true,
  },
  {
    titulo: 'Saylormoon12',
    medio: 'Vogue',
    descripcion:
      'Un relato de inspiración estival bajo el paraguas temático de «los afectos y el verano». Sobre los demoledores secretos que ocultan algunas pantallas.',
    url: 'https://www.vogue.es/articulos/saylormoon12-relato-marta-jimenez-serrano',
  },
]

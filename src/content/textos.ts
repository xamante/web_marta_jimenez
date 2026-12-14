/**
 * Artículos y relatos, copiados de la web anterior.
 *
 * Los textos con `slug` se leen completos en esta web, en `/textos/<slug>`. Su cuerpo está en
 * `src/content/textos/<slug>.md`: un párrafo por bloque y cursivas entre asteriscos. El resto
 * enlaza al medio que los publicó.
 */
export type Texto = {
  titulo: string
  medio: string
  descripcion?: string
  /** Dirección de lectura: interna si el texto está alojado aquí, externa si no. */
  url: string
  slug?: string
}

function alojado(texto: Omit<Texto, 'url'> & { slug: string }): Texto {
  return { ...texto, url: `/textos/${texto.slug}` }
}

export const columnasElMundo: Texto[] = [
  'Morir de literalidad|morir-de-literalidad',
  'El escritor soy yo|el-escritor-soy-yo',
  'Érase una vez en el mundo|erase-una-vez-en-el-mundo',
  'La agenda de papel|la-agenda-de-papel',
  'Segunda mamá|segunda-mama',
  'Usos amorosos del siglo XXI|usos-amorosos-del-siglo-xxi',
].map((linea) => {
  const [titulo, slug] = linea.split('|')

  return alojado({ titulo, medio: 'El Mundo', slug })
})

export const urlAutoraElMundo = 'https://www.elmundo.es/autor/marta-jimenez-serrano.html'

export const relatos: Texto[] = [
  alojado({
    titulo: 'Dicen que son novios',
    medio: 'La Lectura',
    descripcion: 'Un relato de verano para La Lectura.',
    slug: 'dicen-que-son-novios',
  }),
  {
    titulo: 'Cronología',
    medio: 'El Cultural',
    descripcion: 'Un cuento inédito. Una historia de infidelidad en pleno verano.',
    url: 'https://www.elespanol.com/el-cultural/letras/20230806/cronologia-cuento-inedito-marta-jimenez-serrano/783671764_0.html',
  },
  alojado({ titulo: 'María', medio: 'S Moda', slug: 'maria' }),
  alojado({ titulo: 'La vida deseada', medio: 'Telva', slug: 'la-vida-deseada' }),
  {
    titulo: 'Saylormoon12',
    medio: 'Vogue',
    descripcion:
      'Un relato de inspiración estival bajo el paraguas temático de «los afectos y el verano». Sobre los demoledores secretos que ocultan algunas pantallas.',
    url: 'https://www.vogue.es/articulos/saylormoon12-relato-marta-jimenez-serrano',
  },
]

/** Textos que se leen completos en esta web. */
export const textosAlojados = [...relatos, ...columnasElMundo].filter(
  (texto): texto is Texto & { slug: string } => Boolean(texto.slug),
)

export function buscarTexto(slug: string) {
  return textosAlojados.find((texto) => texto.slug === slug)
}

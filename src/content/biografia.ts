import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

/**
 * Texto de partida de la biografía. Es lo que el panel muestra la primera vez que se abre
 * «Biografía» y lo que la web enseña mientras no se haya guardado nada allí. Después
 * manda el panel.
 *
 * En cada párrafo, lo que va entre asteriscos sale en cursiva.
 */
const CURSIVA = 2

function aTextoEnriquecido(parrafos: string[]): SerializedEditorState {
  return {
    root: {
      type: 'root',
      direction: 'ltr',
      format: '',
      indent: 0,
      version: 1,
      children: parrafos.map((parrafo) => ({
        type: 'paragraph',
        direction: 'ltr',
        format: '',
        indent: 0,
        textFormat: 0,
        textStyle: '',
        version: 1,
        children: parrafo
          .split('*')
          .map((texto, i) => ({
            type: 'text',
            detail: 0,
            format: i % 2 ? CURSIVA : 0,
            mode: 'normal',
            style: '',
            text: texto,
            version: 1,
          }))
          .filter((nodo) => nodo.text),
      })),
    },
  } as SerializedEditorState
}

/** Presentación breve de la portada, junto a la foto. */
export const presentacionInicial = aTextoEnriquecido([
  'Marta Jiménez Serrano (Madrid, 1990) es autora del poemario *La edad ligera*, de la novela *Los nombres propios*, del libro de relatos *No todo el mundo* y de *Oxígeno*. *Un matrimonio* (Alfaguara, 2027) es su último libro.',
  'Su obra ha sido traducida al italiano, al portugués y al turco. Vive en Madrid, donde imparte clases de escritura creativa.',
])

/** Biografía completa de la página «Sobre mí». */
export const biografiaInicial = aTextoEnriquecido([
  'Marta Jiménez Serrano (Madrid, 1990) es licenciada en Filología Hispánica y máster en Estudios Literarios y Letras Modernas. Es autora del poemario *La edad ligera* (2021), que fue accésit del Premio Adonáis 2020; de la novela *Los nombres propios* (2021), que resultó finalista del premio Premier Roman de Chambéry y fue seleccionada por *El Cultural* como uno de los mejores debuts del año; del libro de relatos *No todo el mundo* (2023), que obtuvo el Premio Nollegiu 2023 y fue finalista del Premio de las Librerías de Madrid y del Premio de Literatura Open Bank de *Vanity Fair*, además de ser elegido como uno de los libros del año por medios como *Babelia*, Cadena SER y RTVE; y de la novela de no ficción *Oxígeno* (Alfaguara, 2026), que obtuvo el premio Un año de libros de El Corte Inglés y fue seleccionada uno de los mejores libros del año por medios como *Forbes* o *La Lectura*. Su obra ha sido traducida al italiano, al portugués y al turco.',
  'Ha trabajado como columnista en *La Lectura* (*El Mundo*) y como colaboradora del programa de televisión *Ovejas eléctricas* (TVE), y ha conducido secciones literarias de radio en RNE y en Cadena SER.',
  'Obtuvo la beca de la residencia de escritores de la Cité des Arts (París) y fue seleccionada por la FIL Guadalajara como una de las mejores autoras menores de cuarenta años en su lista «26 en el 26». Actualmente vive en Madrid, donde imparte clases de escritura creativa.',
  '*Un matrimonio* (Alfaguara, 2027) es su último libro.',
])

/** Un texto del editor sin ningún párrafo con letras cuenta como vacío. */
export function tieneTexto(estado: null | SerializedEditorState | undefined) {
  const recorrer = (nodo: unknown): boolean => {
    if (!nodo || typeof nodo !== 'object') return false
    if ('text' in nodo && typeof nodo.text === 'string' && nodo.text.trim()) return true

    return 'children' in nodo && Array.isArray(nodo.children) && nodo.children.some(recorrer)
  }

  return recorrer(estado?.root)
}

/**
 * Contenido de los libros, copiado de la web anterior y de la biografía.
 * En la fase del panel de administración pasará a gestionarse desde Payload.
 */
export type Libro = {
  slug: string
  titulo: string
  genero?: string
  editorial: string
  anio: number
  portada: { src: string; ancho: number; alto: number }
  entradilla?: string
  cita?: { texto: string; autor: string }
  premios?: string[]
  sinopsis?: string[]
  enlaces?: { etiqueta: string; url: string }[]
  /** Vídeo de la presentación del libro. */
  presentacion?: { texto: string; url: string }
}

/** Antologías y libros colectivos en los que participa. */
export type Colaboracion = {
  titulo: string
  editorial?: string
  anio: number
  descripcion?: string
  url?: string
}

export type Traduccion = {
  titulo: string
  idioma: string
  editorial?: string
  /** Título original, cuando está confirmado. */
  original?: string
  portada: { src: string; ancho: number; alto: number }
  url?: string
}

export const libros: Libro[] = [
  {
    slug: 'un-matrimonio',
    titulo: 'Un matrimonio',
    editorial: 'Alfaguara',
    anio: 2027,
    portada: { src: '/img/libros/un-matrimonio.jpg', ancho: 886, alto: 1400 },
  },
  {
    slug: 'oxigeno',
    titulo: 'Oxígeno',
    genero: 'No ficción',
    editorial: 'Alfaguara',
    anio: 2026,
    portada: { src: '/img/libros/oxigeno.jpg', ancho: 886, alto: 1400 },
    entradilla:
      'El libro más personal de la última revelación literaria española. Una poderosa historia real sobre la vida, el amor, la muerte y la literatura.',
    cita: {
      texto:
        'Oxígeno es la confirmación de que Marta Jiménez Serrano pertenece a la misma patria literaria que Zadie Smith, Nora Ephron o Joan Didion. Un texto emocionante, preciso, literario y lleno de furia de clase, que convierte el parpadeo entre la vida y la muerte en un universo de posibilidades, en la vida misma negándose a claudicar',
      autor: 'Alana S. Portero',
    },
    premios: ['Premio Un año de libros de El Corte Inglés'],
    sinopsis: [
      'En noviembre de 2020, pocos meses antes de publicar su primera novela, la autora de este libro estuvo a punto de morir. Un sábado como cualquier otro, en su casa, sin saberlo, ella y su pareja se estaban muriendo. La caldera tenía una fuga y el monóxido de carbono les fue adormeciendo hasta que Marta se levantó a duras penas para ir al baño. Ahí, cayó desplomada y se golpeó la cabeza. Cinco años ha necesitado para narrar esta experiencia en una historia que conjuga la tensión narrativa, la ansiedad y la esperanza.',
      'Oxígeno es «el libro que nunca hubiera querido escribir», el relato de los minutos en los que se les escapaba la vida, el de los meses que siguieron el accidente y el de los años que lo precedieron todo, cuando se enamoraron y empezaron a construir una vida sin pensar que podría terminar en cualquier momento. Combinando con maestría la sensibilidad, el sentido del humor y la lucidez, la autora mira de frente a la muerte para celebrar el asombro diario de seguir aquí.',
    ],
    enlaces: [
      {
        etiqueta: 'Buscar en librerías',
        url: 'https://www.todostuslibros.com/libros/oxigeno_978-84-204-5399-6',
      },
      {
        etiqueta: 'Web de la editorial',
        url: 'https://www.penguinlibros.com/es/libro-de-biografias/438355-libro-oxigeno-9788420453996',
      },
    ],
    presentacion: {
      texto:
        'Presentación de Oxígeno en el Espacio Fundación Telefónica, en conversación con Nerea Pérez de las Heras.',
      url: 'https://www.youtube.com/watch?v=071j0yk0KeE',
    },
  },
  {
    slug: 'no-todo-el-mundo',
    titulo: 'No todo el mundo',
    genero: 'Relatos',
    editorial: 'Sexto Piso',
    anio: 2023,
    portada: { src: '/img/libros/no-todo-el-mundo.jpg', ancho: 919, alto: 1400 },
    entradilla: 'Una visión caleidoscópica del amor que nace y muere en la gran ciudad.',
    cita: {
      texto:
        'Escritos con deliciosa osadía y un deslumbrante sentido de la velocidad, estos relatos conforman un retrato lúcido, compasivo y divertidísimo del amor contemporáneo',
      autor: 'Alejandro Zambra',
    },
    premios: [
      'Premio Nollegiu 2023 (Mejor Libro de Relatos en castellano)',
      'Finalista del Premio de las Librerías de Madrid (Mejor Libro de Ficción)',
      'Finalista del Premio de Literatura Openbank de Vanity Fair (Mejor Libro de Ficción en castellano)',
    ],
    sinopsis: [
      'Marcelo y Eloísa no lo saben, pero están abocados a dejarlo. Claudia y Fran piensan que esta vez todo será distinto. Nerea cree que no está enamorada de su profesor, y Luis, que se ha enamorado de su alumna. Eva no soporta tener que compartir a Pedro con la pequeña Rita en semanas alternas. Guille no sabe si le gusta Carmen o si la odia…',
      'Los relatos de No todo el mundo ofrecen una visión caleidoscópica del amor que nace y muere en la gran ciudad. Entre ilusiones y desengaños, nos sumergimos en una clarividente reflexión sobre la manera en que nos definen las relaciones que mantenemos y cómo encajamos nuestra singularidad en la mirada del otro.',
      'Con la elegancia y madurez narrativa que ya demostrara en Los nombres propios, Marta Jiménez Serrano construye en su segundo libro un mapa de la intimidad preciso, minucioso y delicado. Emotivo pero también irónico, unas veces radiante y otras agridulce, No todo el mundo funciona como un espejo en el que no podemos sino vernos reflejados y nos recuerda que todos, para bien o para mal, en algún momento hemos visto nuestra existencia sacudida por el implacable poder del amor y sus consecuencias.',
    ],
    enlaces: [
      {
        etiqueta: 'Buscar en librerías',
        url: 'https://www.todostuslibros.com/libros/no-todo-el-mundo_978-84-19261-33-5',
      },
      {
        etiqueta: 'Leer las primeras páginas',
        url: 'https://mcusercontent.com/fe865215d4f127b9457560177/files/8e14bd5e-a323-8011-11bd-bdbd447195f2/Adelanto_No_todo_el_mundo.pdf',
      },
    ],
    presentacion: {
      texto:
        'Presentación de No todo el mundo en el Espacio Fundación Telefónica, en conversación con la artista Coco Dávez.',
      url: 'https://www.youtube.com/watch?v=TgJLOGKy73U',
    },
  },
  {
    slug: 'los-nombres-propios',
    titulo: 'Los nombres propios',
    genero: 'Novela',
    editorial: 'Sexto Piso',
    anio: 2021,
    portada: { src: '/img/libros/los-nombres-propios.jpg', ancho: 897, alto: 1400 },
    cita: {
      texto:
        'Con hondura y verdad, Marta Jiménez Serrano nos relata el camino de la infancia a la primera juventud. Preciosa',
      autor: 'Elvira Lindo',
    },
    premios: [
      'Finalista del premio Premier Roman de Chambéry',
      'Uno de los mejores debuts del año según El Cultural',
    ],
    sinopsis: [
      '¿Quién es Belaundia Fu? Es la mejor amiga de Marta a los siete años, la amiga invisible que se queda con ella cuando las cosas no salen bien y ni siquiera la abuela es capaz de consolarla. Belaundia Fu es la voz sensata, ideal e infalible que, en la adolescencia de Marta, le dice las verdades a la cara: por ejemplo, que ese chico, Charlie, no le conviene. Pero cuando Marta ya ha cumplido veintidós, cuando ya se ha licenciado, cuando está empezando a tomar las decisiones que van a marcar el resto de su vida, ¿qué hace todavía ahí Belaundia Fu? Ahí sigue porque es quien, desde siempre, le ha narrado a Marta su propia historia. ¿Quién es Belaundia Fu?, nos preguntamos, aunque la pregunta verdaderamente importante es: ¿quién es Marta?',
      'Luminosa y emocionante, Los nombres propios es una indagación sobre la identidad y la relación que establecemos con el mundo que nos rodea. Dominada por una voz narrativa de una madurez excepcional, la primera novela de Marta Jiménez Serrano reflexiona sobre cómo llegamos a convertirnos en quienes somos, sobre el hecho mismo de crecer y la manera en que lo hacemos: aprendiendo a nombrar aquello que nos importa.',
    ],
    enlaces: [
      {
        etiqueta: 'Buscar en librerías',
        url: 'https://www.todostuslibros.com/libros/los-nombres-propios_978-84-18342-25-7',
      },
      {
        etiqueta: 'Web de la editorial',
        url: 'https://sextopiso.es/esp/item/572/2/los-nombres-propios',
      },
    ],
    presentacion: {
      texto:
        'Presentación de Los nombres propios en el Espacio Fundación Telefónica, en conversación con la escritora Elvira Lindo.',
      url: 'https://www.youtube.com/watch?v=nul6iNqqFU4',
    },
  },
  {
    slug: 'la-edad-ligera',
    titulo: 'La edad ligera',
    genero: 'Poesía',
    editorial: 'Rialp',
    anio: 2021,
    portada: { src: '/img/libros/la-edad-ligera.jpg', ancho: 937, alto: 1400 },
    cita: {
      texto:
        'Por la lograda síntesis de frescura y profundidad, sostenida por un ritmo cautivador, que es herencia de la tradición y, a la vez, propuesta novedosa',
      autor: 'Jurado del Premio Adonáis 2020',
    },
    premios: ['Accésit del Premio Adonáis 2020'],
    sinopsis: [
      'Con un título que trae a la memoria el verso del poeta toledano Garcilaso de la Vega –«todo lo mudará la edad ligera»–, el presente libro es, ante todo, un conjunto de poemas en los que queda reflejado el amor como sed, deseo, afán por arrancarle a la relación amorosa su profundidad, su pasión, su «mejor tú», en el decir saliniano, siempre manifestado en un tiempo volátil, huidizo, sin consistencia. Para ello, Jiménez Serrano se vale tanto de un uso abundante de recursos literarios de muy diferente jaez (aliteraciones, paradojas, repeticiones, lenguaje sincopado, descontextualización de estereotipos literarios, pero glosados en clave humorística) como de la musicalidad que expresa la métrica tradicional (décimas, pareados, frecuentes asonancias), dejando constancia en éste, su primer poemario, de su admirable cualidad para fusionar el lenguaje conversacional y el literario, llevándolos a veces al nivel de la comicidad y de lo maravillosamente emotivo. Un libro, en suma, con sello propio.',
    ],
    enlaces: [
      {
        etiqueta: 'Buscar en librerías',
        url: 'https://www.todostuslibros.com/libros/la-edad-ligera_978-84-321-5359-4',
      },
      {
        etiqueta: 'Web de la editorial',
        url: 'https://www.rialp.com/libro/la-edad-ligera_119314/',
      },
    ],
  },
]

export const colaboraciones: Colaboracion[] = [
  {
    titulo: 'Una navidad así',
    anio: 2024,
    descripcion: 'Libro colectivo',
  },
  {
    titulo: 'El gran libro de los pájaros',
    editorial: 'Blackie Books',
    anio: 2023,
    descripcion: 'Antología',
    url: 'https://blackiebooks.org/catalogo/el-gran-libro-de-los-pajaros/',
  },
  {
    titulo: 'Querida Theresa',
    editorial: 'Ediciones Comisura',
    anio: 2022,
    descripcion:
      'Un archivo fotográfico de finales del siglo XIX sorprendentemente olvidado. Querida Theresa parte de su hallazgo para escribir cinco textos de ficción.',
    url: 'https://edicionescomisura.com/producto/querida-theresa/',
  },
]

export const traducciones: Traduccion[] = [
  {
    titulo: 'I nomi propri',
    idioma: 'Italiano',
    editorial: 'Giulio Perrone Editore',
    original: 'Los nombres propios',
    portada: { src: '/img/libros/i-nomi-propri.jpg', ancho: 932, alto: 1400 },
    url: 'https://www.giulioperroneditore.com/prodotto/i-nomi-propri/',
  },
  {
    titulo: 'Questa volta sarà diverso',
    idioma: 'Italiano',
    editorial: 'La Nuova Frontiera',
    portada: { src: '/img/libros/questa-volta-sara-diverso.jpg', ancho: 934, alto: 1400 },
  },
  {
    titulo: 'L’età leggera',
    idioma: 'Italiano',
    portada: { src: '/img/libros/l-eta-leggera.jpg', ancho: 962, alto: 1400 },
  },
]

export function buscarLibro(slug: string): Libro | undefined {
  return libros.find((libro) => libro.slug === slug)
}

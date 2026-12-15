/**
 * Carga inicial del panel con el contenido que ya tenía la web.
 *
 * Solo rellena las colecciones que están vacías, así que se puede ejecutar más de una vez
 * sin duplicar nada ni pisar lo que se haya editado en el panel.
 */
import path from 'node:path'
import type { Payload } from 'payload'

import { eventos } from './agenda'
import { colaboraciones, libros, traducciones } from './libros'

// Relativa a la raíz del proyecto: funciona igual desde el script y desde la web en marcha.
const carpetaPortadas = path.resolve(process.cwd(), 'src/seed/portadas')

// La carga no pasa por la web, así que no hay caché que caducar.
const context = { sinRevalidar: true }

/** Convierte párrafos de texto plano en el formato del editor del panel. */
function aTextoEnriquecido(parrafos: string[]) {
  return {
    root: {
      type: 'root',
      direction: 'ltr' as const,
      format: '' as const,
      indent: 0,
      version: 1,
      children: parrafos.map((texto) => ({
        type: 'paragraph',
        direction: 'ltr' as const,
        format: '' as const,
        indent: 0,
        textFormat: 0,
        textStyle: '',
        version: 1,
        children: [
          {
            type: 'text',
            detail: 0,
            format: 0,
            mode: 'normal',
            style: '',
            text: texto,
            version: 1,
          },
        ],
      })),
    },
  }
}

export async function cargarContenidoInicial(payload: Payload) {
  async function estaVacia(collection: 'colaboraciones' | 'eventos' | 'libros' | 'traducciones') {
    const { totalDocs } = await payload.count({ collection })

    return totalDocs === 0
  }

  async function subirPortada(archivo: string, titulo: string) {
    const imagen = await payload.create({
      collection: 'media',
      data: { alt: `Cubierta de ${titulo}` },
      filePath: path.join(carpetaPortadas, archivo),
      context,
    })

    return imagen.id
  }

  const idPorTitulo = new Map<string, number>()

  if (await estaVacia('libros')) {
    for (const libro of libros) {
      const creado = await payload.create({
        collection: 'libros',
        data: {
          _status: 'published',
          titulo: libro.titulo,
          slug: libro.slug,
          genero: libro.genero,
          editorial: libro.editorial,
          anio: libro.anio,
          portada: await subirPortada(libro.portada.archivo, libro.titulo),
          entradilla: libro.entradilla,
          sinopsis: libro.sinopsis?.length ? aTextoEnriquecido(libro.sinopsis) : undefined,
          cita: libro.cita,
          premios: libro.premios?.map((premio) => ({ premio })),
          enlaces: libro.enlaces,
          presentacion: libro.presentacion,
        },
        context,
      })

      idPorTitulo.set(libro.titulo, creado.id)
    }

    payload.logger.info(`Libros creados: ${libros.length}`)
  } else {
    payload.logger.info('Ya hay libros en el panel: no se tocan.')
  }

  if (await estaVacia('traducciones')) {
    for (const traduccion of traducciones) {
      await payload.create({
        collection: 'traducciones',
        data: {
          titulo: traduccion.titulo,
          idioma: traduccion.idioma,
          editorial: traduccion.editorial,
          libro: traduccion.original ? idPorTitulo.get(traduccion.original) : undefined,
          portada: await subirPortada(traduccion.portada.archivo, traduccion.titulo),
          url: traduccion.url,
        },
        context,
      })
    }

    payload.logger.info(`Traducciones creadas: ${traducciones.length}`)
  } else {
    payload.logger.info('Ya hay traducciones en el panel: no se tocan.')
  }

  if (await estaVacia('colaboraciones')) {
    for (const colaboracion of colaboraciones) {
      await payload.create({ collection: 'colaboraciones', data: colaboracion, context })
    }

    payload.logger.info(`Antologías y libros colectivos creados: ${colaboraciones.length}`)
  } else {
    payload.logger.info('Ya hay antologías en el panel: no se tocan.')
  }

  if (await estaVacia('eventos')) {
    for (const evento of eventos) {
      await payload.create({
        collection: 'eventos',
        data: {
          titulo: evento.titulo,
          fecha: new Date(evento.fecha).toISOString(),
          fecha_tz: evento.zona,
          ciudad: evento.ciudad,
          lugar: evento.lugar,
          enlace: evento.enlace,
        },
        context,
      })
    }

    payload.logger.info(`Eventos creados: ${eventos.length}`)
  } else {
    payload.logger.info('Ya hay eventos en el panel: no se tocan.')
  }
}

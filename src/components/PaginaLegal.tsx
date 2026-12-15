import type { Metadata } from 'next'

import { legal } from '@/content/legal'

import { CabeceraPagina } from './CabeceraPagina'

const formatoFecha = new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeZone: 'UTC' })

/** Metadatos comunes: los borradores no se indexan. */
export function metadatosLegales(titulo: string, descripcion: string): Metadata {
  return {
    title: titulo,
    description: descripcion,
    robots: legal.revisado ? undefined : { index: false, follow: false },
  }
}

/** Página de texto legal: cabecera, aviso de borrador y cuerpo con estilo de lectura. */
export function PaginaLegal({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <>
      <CabeceraPagina etiqueta="Información legal" titulo={titulo}>
        <p className="text-[0.95rem] italic">
          Última actualización: {formatoFecha.format(new Date(legal.actualizado))}
        </p>
      </CabeceraPagina>

      {legal.revisado ? null : (
        <p
          className="mx-auto mt-10 max-w-lectura border border-carmin px-6 py-4 text-center text-carmin"
          role="note"
        >
          Borrador pendiente de completar y revisar con la gestoría. No es todavía el texto
          definitivo.
        </p>
      )}

      <article className="texto-rico mx-auto mt-12 max-w-lectura px-6 md:mt-16">{children}</article>
    </>
  )
}

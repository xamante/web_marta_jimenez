import type { Metadata, Viewport } from 'next'
import React from 'react'

import '@fontsource-variable/bodoni-moda/opsz.css'
import '@fontsource-variable/bodoni-moda/opsz-italic.css'
import '@fontsource-variable/eb-garamond/wght.css'
import '@fontsource-variable/eb-garamond/wght-italic.css'
import './styles.css'

import { Cabecera } from '@/components/Cabecera'
import { Pie } from '@/components/Pie'

export const metadata: Metadata = {
  title: {
    default: 'Marta Jiménez Serrano',
    template: '%s · Marta Jiménez Serrano',
  },
  description:
    'Página oficial de la escritora Marta Jiménez Serrano: libros, agenda, cursos de escritura y textos.',
}

export const viewport: Viewport = {
  themeColor: '#f9efdd',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <a
          className="versalitas sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-marfil focus:p-2"
          href="#contenido"
        >
          Saltar al contenido
        </a>
        <Cabecera />
        <main className="flex-1" id="contenido">
          {children}
        </main>
        <Pie />
      </body>
    </html>
  )
}

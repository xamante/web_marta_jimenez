'use client'

import Link from 'next/link'

import { comprar } from '@/app/(frontend)/cuenta/acciones'

import { Formulario } from './Formulario'

/** Botón de compra con la casilla de acceso inmediato que exige la venta de contenido digital. */
export function FormularioCompra({ curso, precio }: { curso: string; precio: string }) {
  return (
    <Formulario
      accion={comprar}
      boton={`Comprar por ${precio}`}
      casillas={[
        {
          nombre: 'renuncia',
          etiqueta: (
            <>
              Quiero acceder al curso nada más comprarlo y entiendo que, al hacerlo, renuncio al
              derecho de desistimiento de 14 días. He leído las{' '}
              <Link href="/condiciones" target="_blank">
                condiciones de compra
              </Link>
              .
            </>
          ),
        },
      ]}
      enviando="Abriendo el pago…"
      ocultos={{ curso }}
      prefijo="compra"
    />
  )
}

import React from 'react'

type Props = {
  children: React.ReactNode
  className?: string
}

/**
 * Marco de cubierta: filete negro fino por fuera y doble filete carmín por dentro,
 * como en la Collection Blanche.
 */
export function MarcoBlanche({ children, className = '' }: Props) {
  return <div className={`marco-blanche ${className}`}>{children}</div>
}

import type { Metadata } from 'next'

// Las páginas de la cuenta son personales: no se indexan.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function DisposicionCuenta({ children }: { children: React.ReactNode }) {
  return children
}

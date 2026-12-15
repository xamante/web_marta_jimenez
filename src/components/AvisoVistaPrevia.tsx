/** Franja que avisa de que se está viendo un borrador. Solo la ve el personal del panel. */
export function AvisoVistaPrevia({
  publicado,
  salida,
  tipo = 'libro',
}: {
  publicado: boolean
  /** Dirección que cierra la vista previa. */
  salida: string
  tipo?: 'curso' | 'libro'
}) {
  return (
    <aside className="border-b border-carmin bg-carmin px-6 py-3 text-center text-marfil">
      <p className="text-[0.9rem]">
        {publicado
          ? 'Vista previa: estás viendo los últimos cambios guardados, aunque no estén publicados.'
          : `Vista previa: este ${tipo} es un borrador y todavía no aparece en la web.`}{' '}
        {/* Enlace normal: la ruta cambia una cookie y no debe precargarse. */}
        <a className="text-marfil underline" href={salida}>
          Salir de la vista previa
        </a>
      </p>
    </aside>
  )
}

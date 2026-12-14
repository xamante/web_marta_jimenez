type Props = {
  etiqueta?: string
  titulo: string
  children?: React.ReactNode
}

/** Encabezado común de las páginas interiores: etiqueta, título en carmín y entradilla. */
export function CabeceraPagina({ etiqueta, titulo, children }: Props) {
  return (
    <header className="mx-auto flex max-w-lectura flex-col items-center px-6 pt-12 text-center md:pt-20">
      {etiqueta ? <p className="versalitas">{etiqueta}</p> : null}
      <h1 className="mt-3 text-[2.5rem] text-carmin md:text-[3.3rem]">{titulo}</h1>
      <hr className="filete mt-7" />
      {children ? <div className="mt-7">{children}</div> : null}
    </header>
  )
}

type Props = {
  children: React.ReactNode
  id?: string
}

export function TituloSeccion({ children, id }: Props) {
  return (
    <div className="mb-10 flex flex-col items-center gap-4 text-center md:mb-14">
      <h2 className="text-[1.7rem] md:text-[2rem]" id={id}>
        {children}
      </h2>
      <hr className="filete" />
    </div>
  )
}

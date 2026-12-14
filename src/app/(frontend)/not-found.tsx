import Link from 'next/link'

export default function NoEncontrada() {
  return (
    <section className="mx-auto max-w-lectura px-6 py-24 text-center md:py-36">
      <p className="versalitas">Página en blanco</p>
      <h1 className="mt-4 text-[2.2rem] text-carmin md:text-[2.8rem]">
        Esta página aún no está escrita
      </h1>
      <hr className="filete mx-auto mt-8" />
      <p className="mt-8">Puede que la dirección haya cambiado o que la sección esté en camino.</p>
      <p className="mt-10">
        <Link className="boton" href="/">
          Volver al inicio
        </Link>
      </p>
    </section>
  )
}

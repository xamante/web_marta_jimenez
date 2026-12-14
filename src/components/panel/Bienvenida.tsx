import type { ServerProps } from 'payload'

const accesos = [
  { href: '/admin/collections/eventos/create', texto: 'Añadir un evento' },
  { href: '/admin/collections/libros/create', texto: 'Añadir un libro' },
  { href: '/admin/collections/eventos', texto: 'Ver la agenda' },
  { href: '/admin/collections/libros', texto: 'Ver los libros' },
]

/** Cabecera del inicio del panel: saludo y accesos directos a lo que más se usa. */
export function Bienvenida({ user }: ServerProps) {
  const nombre = typeof user?.nombre === 'string' ? user.nombre.trim().split(' ')[0] : ''

  return (
    <section className="bienvenida">
      <h1 className="bienvenida__titulo">{nombre ? `Hola, ${nombre}` : 'Hola'}</h1>
      <p className="bienvenida__texto">
        Desde aquí se actualizan la agenda y los libros de la web. Los cambios se ven en la web nada
        más guardar.
      </p>
      <ul className="bienvenida__accesos">
        {accesos.map((acceso) => (
          <li key={acceso.href}>
            <a className="bienvenida__acceso" href={acceso.href}>
              {acceso.texto}
            </a>
          </li>
        ))}
        <li>
          <a className="bienvenida__acceso bienvenida__acceso--web" href="/" target="_blank">
            Abrir la web
          </a>
        </li>
      </ul>
    </section>
  )
}

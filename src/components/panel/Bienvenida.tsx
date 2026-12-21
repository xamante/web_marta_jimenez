import type { ServerProps } from 'payload'

import { esTecnico } from '@/access'
import { almacenPersistente } from '@/lib/almacen'

const accesos = [
  { href: '/admin/collections/eventos/create', texto: 'Añadir un evento' },
  { href: '/admin/collections/libros/create', texto: 'Añadir un libro' },
  { href: '/admin/collections/eventos', texto: 'Ver la agenda' },
  { href: '/admin/collections/libros', texto: 'Ver los libros' },
  { href: '/admin/globals/biografia', texto: 'Editar la biografía' },
]

/** Cabecera del inicio del panel: saludo y accesos directos a lo que más se usa. */
export function Bienvenida({ user }: ServerProps) {
  const nombre = typeof user?.nombre === 'string' ? user.nombre.trim().split(' ')[0] : ''

  return (
    <section className="bienvenida">
      <h1 className="bienvenida__titulo">{nombre ? `Hola, ${nombre}` : 'Hola'}</h1>
      <p className="bienvenida__texto">
        Desde aquí se actualizan la agenda, los libros y la biografía de la web. Los cambios se ven
        en la web nada más guardar.
      </p>
      {/* Aviso para el técnico: sin disco persistente, lo que se suba se pierde al desplegar. */}
      {esTecnico(user ?? null) && !almacenPersistente() ? (
        <p className="bienvenida__aviso" role="alert">
          Las imágenes y los PDFs se están guardando en un disco temporal y se perderán en el
          próximo despliegue. Falta montar un volumen en el alojamiento y poner su ruta en la
          variable <code>ALMACEN_DIR</code>.
        </p>
      ) : null}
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

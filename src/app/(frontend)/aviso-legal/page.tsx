import Link from 'next/link'

import { metadatosLegales, PaginaLegal } from '@/components/PaginaLegal'
import { titular } from '@/content/legal'
import { urlSitio } from '@/lib/sitio'

export const metadata = metadatosLegales(
  'Aviso legal',
  'Quién es la titular de esta web y condiciones de uso.',
)

export default function AvisoLegal() {
  return (
    <PaginaLegal titulo="Aviso legal">
      <h2>Titular de la web</h2>
      <p>
        En cumplimiento de la Ley 34/2002, de servicios de la sociedad de la información y de
        comercio electrónico, se informa de que la titular de {urlSitio.replace('https://', '')} es:
      </p>
      <ul>
        <li>Titular: {titular.nombre}</li>
        <li>NIF: {titular.nif}</li>
        <li>Domicilio: {titular.domicilio}</li>
        <li>Correo electrónico: {titular.correo}</li>
      </ul>

      <h2>Qué es esta web</h2>
      <p>
        Es la página personal de la escritora Marta Jiménez Serrano. Informa sobre sus libros, su
        agenda y sus textos, y vende cursos de escritura grabados.
      </p>

      <h2>Propiedad intelectual</h2>
      <p>
        Los textos, las fotografías, el diseño y el contenido de los cursos pertenecen a la titular
        o se usan con permiso de sus autores. Las cubiertas de los libros pertenecen a sus
        editoriales. No se pueden reproducir, distribuir ni transformar sin autorización, salvo la
        cita en los términos que permite la ley.
      </p>

      <h2>Uso de la web</h2>
      <p>
        Quien visita la web se compromete a usarla de forma lícita, a no intentar acceder a zonas
        restringidas y a no compartir su cuenta ni el contenido de los cursos con otras personas.
      </p>

      <h2>Responsabilidad</h2>
      <p>
        La titular procura que la información esté actualizada y que la web funcione, pero no puede
        garantizar que no haya errores o interrupciones. Los enlaces a otras páginas se ofrecen como
        referencia: la titular no responde de su contenido.
      </p>

      <h2>Datos personales y compras</h2>
      <p>
        El tratamiento de datos personales se explica en la{' '}
        <Link href="/privacidad">política de privacidad</Link>, y la compra de cursos, en las{' '}
        <Link href="/condiciones">condiciones de compra</Link>.
      </p>

      <h2>Ley aplicable</h2>
      <p>
        Este aviso se rige por la ley española. Las personas consumidoras pueden acudir a los
        tribunales de su domicilio.
      </p>
    </PaginaLegal>
  )
}

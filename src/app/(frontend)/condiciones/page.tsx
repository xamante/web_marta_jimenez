import Link from 'next/link'

import { metadatosLegales, PaginaLegal } from '@/components/PaginaLegal'
import { titular } from '@/content/legal'

export const metadata = metadatosLegales(
  'Condiciones de compra',
  'Condiciones de compra de los cursos de escritura de Marta Jiménez Serrano.',
)

export default function Condiciones() {
  return (
    <PaginaLegal titulo="Condiciones de compra">
      <h2>Quién vende</h2>
      <p>
        Los cursos los vende {titular.nombre}, con NIF {titular.nif} y domicilio en{' '}
        {titular.domicilio}. Contacto: {titular.correo}.
      </p>

      <h2>Qué se compra</h2>
      <p>
        Cursos de escritura grabados: contenido digital formado por vídeos, textos y, en algunos
        casos, documentos en PDF. La página de cada curso describe su contenido y su programa.
      </p>

      <h2>Precio y pago</h2>
      <p>
        El precio de cada curso aparece en su página, en euros y con los impuestos incluidos. Es un
        pago único. El pago se hace con tarjeta u otros medios disponibles a través de Stripe, en
        una página segura de ese proveedor.
      </p>

      <h2>Cómo se compra</h2>
      <ol>
        <li>Creas una cuenta con tu nombre y tu correo, y confirmas el correo.</li>
        <li>En la página del curso, pulsas «Comprar» y completas el pago.</li>
        <li>
          Cuando el pago se confirma, el curso aparece en «Mi cuenta» y recibes un correo de
          confirmación.
        </li>
      </ol>

      <h2>Acceso</h2>
      <p>
        El acceso empieza en cuanto se confirma el pago y no tiene fecha de caducidad mientras el
        curso siga disponible en la web. La cuenta es personal: no se puede compartir ni ceder, y el
        contenido de los cursos no se puede descargar para redistribuirlo, grabar ni publicar.
      </p>

      <h2>Derecho de desistimiento</h2>
      <p>
        La ley reconoce a las personas consumidoras un plazo de 14 días para desistir de una compra
        a distancia. En el contenido digital que no se entrega en soporte material, ese derecho se
        pierde cuando el acceso empieza con tu consentimiento expreso y sabiendo que lo pierdes. Por
        eso, antes de pagar se te pide que marques una casilla para acceder al curso de inmediato.
      </p>

      <h2>Incidencias y devoluciones</h2>
      <p>
        Si tienes cualquier problema con una compra o con el acceso a un curso, escribe a{' '}
        {titular.correo}. Si se devuelve el importe de una compra, el acceso a ese curso se retira.
      </p>

      <h2>Datos personales</h2>
      <p>
        El tratamiento de tus datos se explica en la{' '}
        <Link href="/privacidad">política de privacidad</Link>.
      </p>

      <h2>Ley aplicable</h2>
      <p>
        Estas condiciones se rigen por la ley española. Las personas consumidoras pueden acudir a
        los tribunales de su domicilio y a la plataforma europea de resolución de litigios en línea.
      </p>
    </PaginaLegal>
  )
}

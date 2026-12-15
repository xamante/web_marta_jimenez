import { metadatosLegales, PaginaLegal } from '@/components/PaginaLegal'
import { titular } from '@/content/legal'

export const metadata = metadatosLegales(
  'Política de privacidad',
  'Qué datos personales trata esta web, para qué y con qué derechos.',
)

export default function Privacidad() {
  return (
    <PaginaLegal titulo="Política de privacidad">
      <h2>Responsable</h2>
      <p>
        La responsable del tratamiento es {titular.nombre}, con NIF {titular.nif} y domicilio en{' '}
        {titular.domicilio}. Para cualquier cuestión sobre tus datos puedes escribir a{' '}
        {titular.correo}.
      </p>

      <h2>Qué datos se tratan y para qué</h2>
      <ul>
        <li>
          <strong>Formulario de contacto.</strong> Nombre, correo electrónico y el mensaje que
          escribas, para poder contestarte. La base es tu consentimiento al enviarlo.
        </li>
        <li>
          <strong>Cuenta de los cursos.</strong> Nombre, correo electrónico y contraseña (guardada
          cifrada), para que puedas entrar y acceder a tus cursos. La base es la relación
          contractual.
        </li>
        <li>
          <strong>Compras.</strong> Qué curso has comprado, cuándo y por qué importe, para darte
          acceso y cumplir las obligaciones fiscales. El pago lo gestiona Stripe: esta web no ve ni
          guarda los datos de tu tarjeta.
        </li>
      </ul>
      <p>
        La web no usa tus datos para enviar publicidad ni elabora perfiles, y no tiene boletín de
        novedades.
      </p>

      <h2>Cuánto tiempo se guardan</h2>
      <ul>
        <li>Los mensajes de contacto, el tiempo necesario para atenderlos.</li>
        <li>
          La cuenta y tus compras, hasta que borres la cuenta. Puedes hacerlo tú desde «Mi cuenta».
        </li>
        <li>
          Los justificantes de pago, durante los plazos que exige la normativa fiscal y mercantil.
        </li>
      </ul>

      <h2>Quién más interviene</h2>
      <p>
        Tus datos no se ceden a terceros, salvo obligación legal. Para que la web funcione
        intervienen estos proveedores, que tratan datos por encargo de la responsable:
      </p>
      <ul>
        <li>Railway, donde se aloja la web y su base de datos.</li>
        <li>Stripe, que procesa los pagos.</li>
        <li>Bunny, que sirve los vídeos de los cursos.</li>
        <li>Resend, que envía los correos de la cuenta y de las compras.</li>
      </ul>
      <p>
        Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo. En ese
        caso lo hacen con las garantías que prevé el Reglamento General de Protección de Datos, como
        las cláusulas contractuales tipo.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Puedes pedir el acceso a tus datos, su rectificación o supresión, la limitación del
        tratamiento, oponerte a él y solicitar su portabilidad, escribiendo a {titular.correo}. Si
        diste tu consentimiento, puedes retirarlo en cualquier momento. Si crees que tus datos no se
        tratan correctamente, puedes reclamar ante la Agencia Española de Protección de Datos
        (aepd.es).
      </p>

      <h2>Cookies</h2>
      <p>
        La web solo usa cookies técnicas, necesarias para que funcione: la que mantiene tu sesión
        cuando entras en tu cuenta. No usa cookies de análisis ni de publicidad, por lo que no
        muestra un aviso de cookies. La página de pago de Stripe y el reproductor de vídeo de Bunny
        son servicios de terceros y pueden usar sus propias cookies técnicas.
      </p>
    </PaginaLegal>
  )
}

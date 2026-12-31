# Web de Marta Jiménez Serrano

Web personal de la escritora Marta Jiménez Serrano. Sustituye a la web anterior en WordPress.

## Qué es

Una sola aplicación [Next.js](https://nextjs.org) con [Payload CMS](https://payloadcms.com) integrado:

- **Web pública** en `src/app/(frontend)`.
- **Panel de administración** en `/admin`, en español, servido por Payload desde `src/app/(payload)`.
- **Base de datos** Postgres.

## Sistema de diseño

La estética sigue la de la Collection Blanche de Gallimard: papel marfil, títulos en carmín, texto en negro tinta y filetes finos.

| Color       | Hex       | Uso                                 |
| ----------- | --------- | ----------------------------------- |
| Marfil      | `#F9EFDD` | Fondo                               |
| Negro tinta | `#26211F` | Texto y filete exterior             |
| Rojo carmín | `#A52B31` | Títulos de obra, enlaces y botones  |
| Beige papel | `#B3A28A` | Filetes y bordes. Nunca lleva texto |

- Títulos en Bodoni Moda y lectura en EB Garamond, servidas desde el propio dominio.
- Los colores y tipografías viven en `src/app/(frontend)/styles.css`.
- Los componentes compartidos están en `src/components`.
- La página `/sistema` enseña todas las piezas juntas.

## Puesta en marcha

Requisitos: Node 22 o superior, pnpm y una base de datos Postgres.

```bash
cp .env.example .env   # y rellena DATABASE_URL y PAYLOAD_SECRET
pnpm install
pnpm seed              # carga en el panel los libros y la agenda iniciales
pnpm dev
```

La web queda en `http://localhost:3000` y el panel en `http://localhost:3000/admin`. La primera vez, el panel pide crear una cuenta: esa primera cuenta es la del técnico.

## Comandos

| Comando                                | Qué hace                                                |
| -------------------------------------- | ------------------------------------------------------- |
| `pnpm dev`                             | Servidor de desarrollo                                  |
| `pnpm build`                           | Compilación de producción. No necesita la base de datos |
| `pnpm start`                           | Sirve la compilación de producción                      |
| `pnpm lint`                            | ESLint                                                  |
| `pnpm typecheck`                       | Comprobación de tipos                                   |
| `pnpm seed`                            | Carga inicial del panel. Solo rellena lo que esté vacío |
| `pnpm payload migrate:create <nombre>` | Crea una migración tras cambiar colecciones             |
| `pnpm generate:types`                  | Regenera los tipos de Payload tras cambiar colecciones  |
| `pnpm generate:importmap`              | Regenera el mapa de componentes propios del panel       |

## Contenido

### Lo que se edita en el panel

| Sección del panel              | Dónde se ve                                        |
| ------------------------------ | -------------------------------------------------- |
| Agenda                         | `/agenda` y la portada                             |
| Libros                         | `/libros`, cada ficha y la portada                 |
| Traducciones                   | `/libros` y la ficha del libro original            |
| Antologías y libros colectivos | `/libros`                                          |
| Imágenes                       | Cubiertas de libros y traducciones                 |
| Cursos                         | `/cursos`, la página de cada curso y sus lecciones |
| Matrículas y ventas            | Quién tiene acceso a qué curso                     |
| Alumnado                       | Cuentas creadas en `/cuenta/registro`              |
| Documentos                     | PDFs de las lecciones                              |
| Biografía                      | La presentación de la portada y `/sobre-mi`        |

- **Al guardar, la web se actualiza sola.** Las consultas de `src/lib/datos.ts` se guardan en caché y los hooks de `src/hooks/revalidar.ts` la caducan con cada cambio.
- **Agenda.** Cada evento lleva la hora local y la zona horaria del lugar. La web solo muestra los próximos: cada evento deja de verse solo al pasar su fecha, y sigue guardado en el panel.
- **Libros.** Tienen borradores: «Guardar borrador» no cambia la web y «Publicar cambios» sí. El botón de vista previa abre la ficha con lo último guardado y solo funciona con sesión en el panel. El orden de la lista se cambia arrastrando, y es el mismo en `/libros` y en la portada.
- **Biografía.** Dos textos: la presentación breve de la portada y la biografía completa de `/sobre-mi`. Mientras no se guarden en el panel, la web usa el texto de partida de `src/content/biografia.ts`, que es también el que el panel propone la primera vez. Las fotos no se editan desde el panel.
- **Roles.** La autora gestiona el contenido, los mensajes y su propia cuenta. El técnico, además, crea usuarios y cambia sus roles.

El contenido inicial y sus cubiertas están en `src/seed` y solo sirven para la primera carga.

### Cursos

Los cursos son grabados, de compra única y sin caducidad. Cada curso tiene presentación, precio y un programa de módulos y lecciones; una lección puede llevar vídeo, texto y un PDF.

- **Qué es público.** El catálogo, la presentación, el precio y los títulos del programa. El contenido de una lección solo se entrega a quien tiene matrícula activa, salvo las lecciones marcadas como «de muestra». La comprobación se hace siempre en el servidor (`src/lib/cursos.ts`), y la API pública no devuelve vídeo, texto ni PDF de las lecciones de pago.
- **Cuentas.** El alumnado se registra en `/cuenta/registro`, confirma su correo y entra en `/cuenta`, donde ve sus cursos y compras, cierra la sesión, cambia la contraseña y puede borrar su cuenta. Son cuentas distintas de las del panel y no dan ningún permiso en él (`src/access/index.ts`). Cinco intentos fallidos bloquean la cuenta diez minutos.
- **Compra.** «Comprar» abre Stripe Checkout (`src/app/(frontend)/cuenta/acciones.ts`). La matrícula no se crea al volver de pagar, sino cuando Stripe avisa a `/pagos/webhook` con un aviso firmado. Una devolución completa en Stripe retira el acceso.
- **Matrículas a mano.** En «Matrículas y ventas» se puede invitar a alguien (crear una matrícula) o retirar un acceso (estado «Retirada»).
- **Vídeo.** Se sube en el panel de Bunny Stream y en la lección se pega su «Video ID». La web firma cada reproducción con un enlace que caduca en una hora (`src/lib/bunny.ts`).
- **PDFs.** Se suben en la lección. No tienen dirección pública: cada descarga comprueba la matrícula.
- **Correos.** Confirmación de cuenta, recuperación de contraseña y confirmación de compra (`src/lib/correos.ts`). Sin `RESEND_API_KEY` se escriben en la consola del servidor.

Configuración en los servicios externos:

| Servicio | Qué hay que hacer                                                                                                                                                                                                                                     |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Stripe   | Crear un webhook a `https://<dominio>/pagos/webhook` con los eventos `checkout.session.completed`, `checkout.session.async_payment_succeeded` y `charge.refunded`. Su secreto va en `STRIPE_WEBHOOK_SECRET` y la clave secreta en `STRIPE_SECRET_KEY` |
| Bunny    | En la biblioteca de Stream, activar «Embed view token authentication». El identificador de la biblioteca va en `BUNNY_STREAM_LIBRARY_ID` y la clave en `BUNNY_STREAM_TOKEN_KEY`                                                                       |
| Resend   | Verificar el dominio del remitente. La clave va en `RESEND_API_KEY` y el remitente en `EMAIL_FROM`                                                                                                                                                    |

### Lo que sigue en archivos

| Archivo                 | Qué contiene                                         |
| ----------------------- | ---------------------------------------------------- |
| `src/content/textos.ts` | Columnas y relatos publicados en prensa              |
| `src/content/textos/`   | Cuerpo de los textos que se leen completos en la web |
| `src/content/medios.ts` | Televisión y radio                                   |

El formulario de contacto de `/sobre-mi` guarda los mensajes en la sección «Mensajes» del panel. Si `CONTACT_TO` tiene una dirección, además avisa por correo de cada mensaje.

Los textos legales (`/aviso-legal`, `/privacidad` y `/condiciones`) están en `src/app/(frontend)` y toman los datos de la titular de `src/content/legal.ts`. Mientras no estén revisados se muestran como borrador y no se indexan.

Las direcciones de la web anterior se redirigen a las nuevas en `next.config.ts`.

## Despliegue

Pensado para Railway, pero vale para cualquier alojamiento con Node, Postgres y un disco persistente.

1. **Servicio.** Crear un servicio a partir de este repositorio (rama `main`). Compilación: `pnpm build`. Arranque: `pnpm start`.
2. **Base de datos.** Añadir un Postgres y pasar su dirección en `DATABASE_URL`.
3. **Disco.** Añadir un volumen, montarlo en `/data` y poner `ALMACEN_DIR=/data`. Ahí se guardan las imágenes y los PDFs. Sin volumen se pierden en cada despliegue: la web lo avisa en el registro del servidor y, al técnico, en el inicio del panel. Las cubiertas iniciales se reponen solas al arrancar si falta su archivo; lo que se haya subido desde el panel no se puede recuperar.
4. **Variables.** Las de `.env.example`. `PAYLOAD_SECRET` debe ser un valor largo y aleatorio que no cambie. `NEXT_PUBLIC_SITE_URL` es la dirección pública y se lee al compilar: si cambia (por ejemplo, al pasar del dominio de pruebas al definitivo), hay que volver a desplegar.
5. **Comprobación de salud.** Ruta `/salud`. Responde 200 cuando la web arranca y llega a la base de datos.
6. **Primera vez.** Al arrancar con la base de datos vacía, la web crea las tablas y carga los libros y la agenda iniciales. Después hay que entrar en `/admin` y crear la primera cuenta, que es la del técnico.

No hay archivo de configuración de Railway en el repositorio: estos ajustes se hacen en su panel.

### Cambios en la base de datos

En desarrollo, Payload ajusta las tablas solo. En producción las tablas solo cambian con migraciones, que se aplican al arrancar. Por eso, **cada vez que se cambie una colección** hay que crear una migración y subirla con el cambio:

```bash
pnpm payload migrate:create nombre-del-cambio
```

### Antes de abrir al público

- Rellenar `src/content/legal.ts` con los datos de la titular, revisar los tres textos legales con la gestoría y poner `revisado: true`.
- Stripe: pasar a las claves reales, crear el webhook del dominio definitivo y activar el envío de recibos por correo.
- Resend: verificar el dominio del remitente.
- Copia de seguridad de la web anterior y cambio de dominio.
- Programar copias de seguridad de la base de datos y del volumen.

## Estado

Fase 5 de 5, en curso: la web está completa y preparada para desplegar. Falta desplegarla, probar con cuentas reales y cambiar el dominio.

Lo que falta por probar con cuentas reales: el pago en Stripe (en local se ha probado con un Stripe simulado y avisos firmados), la reproducción en Bunny (se ha comprobado la firma, no el reproductor) y el envío de correos con Resend.

Pendiente:

- **Verificación en dos pasos** para las cuentas del panel.
- **Freno de intentos.** `src/lib/limite.ts` cuenta en la memoria de una sola instancia y lee la dirección de quien visita de `x-real-ip` y, si no está, de `x-forwarded-for`. Hay que confirmar en el alojamiento que llegan bien.

Los nueve relatos y columnas que la web anterior alojaba completos se leen en `/textos/<slug>`. Cada uno es un archivo en `src/content/textos`, con un párrafo por bloque y las cursivas entre asteriscos.

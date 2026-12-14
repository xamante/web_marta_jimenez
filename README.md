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

| Comando                   | Qué hace                                                |
| ------------------------- | ------------------------------------------------------- |
| `pnpm dev`                | Servidor de desarrollo                                  |
| `pnpm build`              | Compilación de producción. No necesita la base de datos |
| `pnpm start`              | Sirve la compilación de producción                      |
| `pnpm lint`               | ESLint                                                  |
| `pnpm typecheck`          | Comprobación de tipos                                   |
| `pnpm seed`               | Carga inicial del panel. Solo rellena lo que esté vacío |
| `pnpm generate:types`     | Regenera los tipos de Payload tras cambiar colecciones  |
| `pnpm generate:importmap` | Regenera el mapa de componentes propios del panel       |

## Contenido

### Lo que se edita en el panel

| Sección del panel              | Dónde se ve                                        |
| ------------------------------ | -------------------------------------------------- |
| Agenda                         | `/agenda` y la portada                             |
| Libros                         | `/libros`, cada ficha y el destacado de portada    |
| Traducciones                   | `/libros` y la ficha del libro original            |
| Antologías y libros colectivos | `/libros`                                          |
| Imágenes                       | Cubiertas de libros y traducciones                 |
| Cursos                         | `/cursos`, la página de cada curso y sus lecciones |
| Matrículas y ventas            | Quién tiene acceso a qué curso                     |
| Alumnado                       | Cuentas creadas en `/cuenta/registro`              |
| Documentos                     | PDFs de las lecciones                              |

- **Al guardar, la web se actualiza sola.** Las consultas de `src/lib/datos.ts` se guardan en caché y los hooks de `src/hooks/revalidar.ts` la caducan con cada cambio.
- **Agenda.** Cada evento lleva la hora local y la zona horaria del lugar. Los eventos pasan solos al archivo al llegar su fecha.
- **Libros.** Tienen borradores: «Guardar borrador» no cambia la web y «Publicar cambios» sí. El botón de vista previa abre la ficha con lo último guardado y solo funciona con sesión en el panel. El orden de la lista se cambia arrastrando; el primero es el destacado de la portada.
- **Roles.** La autora gestiona el contenido, los mensajes y su propia cuenta. El técnico, además, crea usuarios y cambia sus roles.

El contenido inicial y sus cubiertas están en `src/seed` y solo sirven para la primera carga.

### Cursos

Los cursos son grabados, de compra única y sin caducidad. Cada curso tiene presentación, precio y un programa de módulos y lecciones; una lección puede llevar vídeo, texto y un PDF.

- **Qué es público.** El catálogo, la presentación, el precio y los títulos del programa. El contenido de una lección solo se entrega a quien tiene matrícula activa, salvo las lecciones marcadas como «de muestra». La comprobación se hace siempre en el servidor (`src/lib/cursos.ts`), y la API pública no devuelve vídeo, texto ni PDF de las lecciones de pago.
- **Cuentas.** El alumnado se registra en `/cuenta/registro`, confirma su correo y entra en `/cuenta`, donde ve sus cursos y compras, cambia la contraseña y puede borrar su cuenta. Son cuentas distintas de las del panel y no dan ningún permiso en él (`src/access/index.ts`). Cinco intentos fallidos bloquean la cuenta diez minutos.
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

| Archivo                  | Qué contiene                                         |
| ------------------------ | ---------------------------------------------------- |
| `src/content/textos.ts`  | Columnas y relatos publicados en prensa              |
| `src/content/textos/`    | Cuerpo de los textos que se leen completos en la web |
| `src/content/charlas.ts` | Charlas, presentaciones y televisión                 |

El formulario de contacto de `/sobre-mi` guarda los mensajes en la sección «Mensajes» del panel. Todavía no envía avisos por correo.

Las direcciones de la web anterior se redirigen a las nuevas en `next.config.ts`.

## Estado

Fase 4 de 5: web pública, panel para Agenda y Libros, y cursos con cuentas, compra y acceso. Queda pendiente el lanzamiento (fase 5).

Lo que falta por probar con cuentas reales: el pago en Stripe (en local se ha probado con un Stripe simulado y avisos firmados) y la reproducción en Bunny (se ha comprobado la firma, no el reproductor).

Pendiente para el despliegue:

- **Migraciones.** En desarrollo Payload ajusta las tablas solo. En producción hay que generar y aplicar migraciones (`pnpm payload migrate:create` y `pnpm payload migrate`).
- **Archivos.** Las imágenes se guardan en la carpeta `media/` del servidor y los PDFs de los cursos en `documentos/`. En producción necesitan un volumen persistente o un almacenamiento externo.
- **Freno de intentos.** `src/lib/limite.ts` cuenta en la memoria de una sola instancia y lee la dirección de quien visita de `x-real-ip`. Hay que confirmar que el alojamiento envía esa cabecera.
- **Panel.** Verificación en dos pasos para las cuentas del panel.
- **Textos legales.** Condiciones de compra, privacidad y aviso legal, enlazados desde el registro y la compra.

Los nueve relatos y columnas que la web anterior alojaba completos se leen en `/textos/<slug>`. Cada uno es un archivo en `src/content/textos`, con un párrafo por bloque y las cursivas entre asteriscos.

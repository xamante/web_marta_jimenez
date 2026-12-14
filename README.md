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
pnpm dev
```

La web queda en `http://localhost:3000` y el panel en `http://localhost:3000/admin`.

## Comandos

| Comando               | Qué hace                           |
| --------------------- | ---------------------------------- |
| `pnpm dev`            | Servidor de desarrollo             |
| `pnpm build`          | Compilación de producción          |
| `pnpm start`          | Sirve la compilación de producción |
| `pnpm lint`           | ESLint                             |
| `pnpm typecheck`      | Comprobación de tipos              |
| `pnpm generate:types` | Regenera los tipos de Payload      |

## Contenido

Mientras no exista el panel para cada sección, el contenido vive en `src/content`:

| Archivo      | Qué contiene                                         |
| ------------ | ---------------------------------------------------- |
| `libros.ts`  | Libros, traducciones, antologías y libros colectivos |
| `agenda.ts`  | Eventos. Los pasados se mueven solos al archivo      |
| `textos.ts`  | Columnas y relatos publicados en prensa              |
| `textos/`    | Cuerpo de los textos que se leen completos en la web |
| `charlas.ts` | Charlas, presentaciones y televisión                 |

El formulario de contacto de `/sobre-mi` guarda los mensajes en la colección «Mensajes» del panel. Todavía no envía avisos por correo.

Las direcciones de la web anterior se redirigen a las nuevas en `next.config.ts`.

## Estado

Fase 2 de 5: web pública con el contenido de la web anterior. Quedan pendientes el panel para Agenda y Libros (fase 3), los cursos (fase 4) y el lanzamiento (fase 5).

Los nueve relatos y columnas que la web anterior alojaba completos se leen en `/textos/<slug>`. Cada uno es un archivo en `src/content/textos`, con un párrafo por bloque y las cursivas entre asteriscos.

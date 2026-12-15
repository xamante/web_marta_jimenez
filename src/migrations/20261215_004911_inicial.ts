import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_eventos_fecha_tz" AS ENUM('Europe/Madrid', 'Atlantic/Canary', 'Europe/London', 'America/Mexico_City', 'America/Bogota', 'America/Santiago', 'America/Argentina/Buenos_Aires', 'America/New_York');
  CREATE TYPE "public"."enum_libros_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__libros_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_cursos_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__cursos_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_matriculas_estado" AS ENUM('activa', 'retirada');
  CREATE TYPE "public"."enum_matriculas_origen" AS ENUM('compra', 'manual');
  CREATE TYPE "public"."enum_users_rol" AS ENUM('autora', 'tecnico');
  CREATE TABLE "eventos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"titulo" varchar NOT NULL,
  	"fecha" timestamp(3) with time zone NOT NULL,
  	"fecha_tz" "enum_eventos_fecha_tz" DEFAULT 'Europe/Madrid' NOT NULL,
  	"ciudad" varchar NOT NULL,
  	"lugar" varchar NOT NULL,
  	"enlace" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "libros_premios" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"premio" varchar
  );
  
  CREATE TABLE "libros_enlaces" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"etiqueta" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "libros" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"titulo" varchar,
  	"slug" varchar,
  	"portada_id" integer,
  	"genero" varchar,
  	"editorial" varchar,
  	"anio" numeric,
  	"entradilla" varchar,
  	"sinopsis" jsonb,
  	"cita_texto" varchar,
  	"cita_autor" varchar,
  	"presentacion_texto" varchar,
  	"presentacion_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_libros_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_libros_v_version_premios" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"premio" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_libros_v_version_enlaces" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"etiqueta" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_libros_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_titulo" varchar,
  	"version_slug" varchar,
  	"version_portada_id" integer,
  	"version_genero" varchar,
  	"version_editorial" varchar,
  	"version_anio" numeric,
  	"version_entradilla" varchar,
  	"version_sinopsis" jsonb,
  	"version_cita_texto" varchar,
  	"version_cita_autor" varchar,
  	"version_presentacion_texto" varchar,
  	"version_presentacion_url" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__libros_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "traducciones" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"titulo" varchar NOT NULL,
  	"idioma" varchar NOT NULL,
  	"editorial" varchar,
  	"libro_id" integer,
  	"portada_id" integer NOT NULL,
  	"url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "colaboraciones" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"titulo" varchar NOT NULL,
  	"editorial" varchar,
  	"anio" numeric NOT NULL,
  	"descripcion" varchar,
  	"url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "cursos_modulos_lecciones" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"duracion" varchar,
  	"muestra" boolean DEFAULT false,
  	"video" varchar,
  	"texto" jsonb,
  	"pdf_id" integer
  );
  
  CREATE TABLE "cursos_modulos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titulo" varchar
  );
  
  CREATE TABLE "cursos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"titulo" varchar,
  	"slug" varchar,
  	"precio" numeric,
  	"cerrado" boolean DEFAULT false,
  	"portada_id" integer,
  	"resumen" varchar,
  	"descripcion" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_cursos_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_cursos_v_version_modulos_lecciones" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"duracion" varchar,
  	"muestra" boolean DEFAULT false,
  	"video" varchar,
  	"texto" jsonb,
  	"pdf_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cursos_v_version_modulos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cursos_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_titulo" varchar,
  	"version_slug" varchar,
  	"version_precio" numeric,
  	"version_cerrado" boolean DEFAULT false,
  	"version_portada_id" integer,
  	"version_resumen" varchar,
  	"version_descripcion" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__cursos_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "matriculas" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alumno_id" integer NOT NULL,
  	"curso_id" integer NOT NULL,
  	"estado" "enum_matriculas_estado" DEFAULT 'activa' NOT NULL,
  	"origen" "enum_matriculas_origen" DEFAULT 'manual' NOT NULL,
  	"importe" numeric,
  	"pagado_el" timestamp(3) with time zone,
  	"renuncia_desistimiento" boolean,
  	"stripe_sesion" varchar,
  	"stripe_pago" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "alumnos_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "alumnos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nombre" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"_verified" boolean,
  	"_verificationtoken" varchar,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "documentos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "mensajes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nombre" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"mensaje" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nombre" varchar,
  	"rol" "enum_users_rol" DEFAULT 'autora' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"eventos_id" integer,
  	"libros_id" integer,
  	"traducciones_id" integer,
  	"colaboraciones_id" integer,
  	"media_id" integer,
  	"cursos_id" integer,
  	"matriculas_id" integer,
  	"alumnos_id" integer,
  	"documentos_id" integer,
  	"mensajes_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"alumnos_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "libros_premios" ADD CONSTRAINT "libros_premios_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."libros"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "libros_enlaces" ADD CONSTRAINT "libros_enlaces_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."libros"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "libros" ADD CONSTRAINT "libros_portada_id_media_id_fk" FOREIGN KEY ("portada_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_libros_v_version_premios" ADD CONSTRAINT "_libros_v_version_premios_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_libros_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_libros_v_version_enlaces" ADD CONSTRAINT "_libros_v_version_enlaces_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_libros_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_libros_v" ADD CONSTRAINT "_libros_v_parent_id_libros_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."libros"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_libros_v" ADD CONSTRAINT "_libros_v_version_portada_id_media_id_fk" FOREIGN KEY ("version_portada_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "traducciones" ADD CONSTRAINT "traducciones_libro_id_libros_id_fk" FOREIGN KEY ("libro_id") REFERENCES "public"."libros"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "traducciones" ADD CONSTRAINT "traducciones_portada_id_media_id_fk" FOREIGN KEY ("portada_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cursos_modulos_lecciones" ADD CONSTRAINT "cursos_modulos_lecciones_pdf_id_documentos_id_fk" FOREIGN KEY ("pdf_id") REFERENCES "public"."documentos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cursos_modulos_lecciones" ADD CONSTRAINT "cursos_modulos_lecciones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cursos_modulos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cursos_modulos" ADD CONSTRAINT "cursos_modulos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cursos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cursos" ADD CONSTRAINT "cursos_portada_id_media_id_fk" FOREIGN KEY ("portada_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cursos_v_version_modulos_lecciones" ADD CONSTRAINT "_cursos_v_version_modulos_lecciones_pdf_id_documentos_id_fk" FOREIGN KEY ("pdf_id") REFERENCES "public"."documentos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cursos_v_version_modulos_lecciones" ADD CONSTRAINT "_cursos_v_version_modulos_lecciones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cursos_v_version_modulos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cursos_v_version_modulos" ADD CONSTRAINT "_cursos_v_version_modulos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cursos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cursos_v" ADD CONSTRAINT "_cursos_v_parent_id_cursos_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."cursos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cursos_v" ADD CONSTRAINT "_cursos_v_version_portada_id_media_id_fk" FOREIGN KEY ("version_portada_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "matriculas" ADD CONSTRAINT "matriculas_alumno_id_alumnos_id_fk" FOREIGN KEY ("alumno_id") REFERENCES "public"."alumnos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "matriculas" ADD CONSTRAINT "matriculas_curso_id_cursos_id_fk" FOREIGN KEY ("curso_id") REFERENCES "public"."cursos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "alumnos_sessions" ADD CONSTRAINT "alumnos_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."alumnos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_eventos_fk" FOREIGN KEY ("eventos_id") REFERENCES "public"."eventos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_libros_fk" FOREIGN KEY ("libros_id") REFERENCES "public"."libros"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_traducciones_fk" FOREIGN KEY ("traducciones_id") REFERENCES "public"."traducciones"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_colaboraciones_fk" FOREIGN KEY ("colaboraciones_id") REFERENCES "public"."colaboraciones"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_cursos_fk" FOREIGN KEY ("cursos_id") REFERENCES "public"."cursos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_matriculas_fk" FOREIGN KEY ("matriculas_id") REFERENCES "public"."matriculas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_alumnos_fk" FOREIGN KEY ("alumnos_id") REFERENCES "public"."alumnos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_documentos_fk" FOREIGN KEY ("documentos_id") REFERENCES "public"."documentos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_mensajes_fk" FOREIGN KEY ("mensajes_id") REFERENCES "public"."mensajes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_alumnos_fk" FOREIGN KEY ("alumnos_id") REFERENCES "public"."alumnos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "eventos_updated_at_idx" ON "eventos" USING btree ("updated_at");
  CREATE INDEX "eventos_created_at_idx" ON "eventos" USING btree ("created_at");
  CREATE INDEX "libros_premios_order_idx" ON "libros_premios" USING btree ("_order");
  CREATE INDEX "libros_premios_parent_id_idx" ON "libros_premios" USING btree ("_parent_id");
  CREATE INDEX "libros_enlaces_order_idx" ON "libros_enlaces" USING btree ("_order");
  CREATE INDEX "libros_enlaces_parent_id_idx" ON "libros_enlaces" USING btree ("_parent_id");
  CREATE INDEX "libros__order_idx" ON "libros" USING btree ("_order");
  CREATE UNIQUE INDEX "libros_slug_idx" ON "libros" USING btree ("slug");
  CREATE INDEX "libros_portada_idx" ON "libros" USING btree ("portada_id");
  CREATE INDEX "libros_updated_at_idx" ON "libros" USING btree ("updated_at");
  CREATE INDEX "libros_created_at_idx" ON "libros" USING btree ("created_at");
  CREATE INDEX "libros__status_idx" ON "libros" USING btree ("_status");
  CREATE INDEX "_libros_v_version_premios_order_idx" ON "_libros_v_version_premios" USING btree ("_order");
  CREATE INDEX "_libros_v_version_premios_parent_id_idx" ON "_libros_v_version_premios" USING btree ("_parent_id");
  CREATE INDEX "_libros_v_version_enlaces_order_idx" ON "_libros_v_version_enlaces" USING btree ("_order");
  CREATE INDEX "_libros_v_version_enlaces_parent_id_idx" ON "_libros_v_version_enlaces" USING btree ("_parent_id");
  CREATE INDEX "_libros_v_parent_idx" ON "_libros_v" USING btree ("parent_id");
  CREATE INDEX "_libros_v_version_version__order_idx" ON "_libros_v" USING btree ("version__order");
  CREATE INDEX "_libros_v_version_version_slug_idx" ON "_libros_v" USING btree ("version_slug");
  CREATE INDEX "_libros_v_version_version_portada_idx" ON "_libros_v" USING btree ("version_portada_id");
  CREATE INDEX "_libros_v_version_version_updated_at_idx" ON "_libros_v" USING btree ("version_updated_at");
  CREATE INDEX "_libros_v_version_version_created_at_idx" ON "_libros_v" USING btree ("version_created_at");
  CREATE INDEX "_libros_v_version_version__status_idx" ON "_libros_v" USING btree ("version__status");
  CREATE INDEX "_libros_v_created_at_idx" ON "_libros_v" USING btree ("created_at");
  CREATE INDEX "_libros_v_updated_at_idx" ON "_libros_v" USING btree ("updated_at");
  CREATE INDEX "_libros_v_latest_idx" ON "_libros_v" USING btree ("latest");
  CREATE INDEX "traducciones__order_idx" ON "traducciones" USING btree ("_order");
  CREATE INDEX "traducciones_libro_idx" ON "traducciones" USING btree ("libro_id");
  CREATE INDEX "traducciones_portada_idx" ON "traducciones" USING btree ("portada_id");
  CREATE INDEX "traducciones_updated_at_idx" ON "traducciones" USING btree ("updated_at");
  CREATE INDEX "traducciones_created_at_idx" ON "traducciones" USING btree ("created_at");
  CREATE INDEX "colaboraciones_updated_at_idx" ON "colaboraciones" USING btree ("updated_at");
  CREATE INDEX "colaboraciones_created_at_idx" ON "colaboraciones" USING btree ("created_at");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "cursos_modulos_lecciones_order_idx" ON "cursos_modulos_lecciones" USING btree ("_order");
  CREATE INDEX "cursos_modulos_lecciones_parent_id_idx" ON "cursos_modulos_lecciones" USING btree ("_parent_id");
  CREATE INDEX "cursos_modulos_lecciones_pdf_idx" ON "cursos_modulos_lecciones" USING btree ("pdf_id");
  CREATE INDEX "cursos_modulos_order_idx" ON "cursos_modulos" USING btree ("_order");
  CREATE INDEX "cursos_modulos_parent_id_idx" ON "cursos_modulos" USING btree ("_parent_id");
  CREATE INDEX "cursos__order_idx" ON "cursos" USING btree ("_order");
  CREATE UNIQUE INDEX "cursos_slug_idx" ON "cursos" USING btree ("slug");
  CREATE INDEX "cursos_portada_idx" ON "cursos" USING btree ("portada_id");
  CREATE INDEX "cursos_updated_at_idx" ON "cursos" USING btree ("updated_at");
  CREATE INDEX "cursos_created_at_idx" ON "cursos" USING btree ("created_at");
  CREATE INDEX "cursos__status_idx" ON "cursos" USING btree ("_status");
  CREATE INDEX "_cursos_v_version_modulos_lecciones_order_idx" ON "_cursos_v_version_modulos_lecciones" USING btree ("_order");
  CREATE INDEX "_cursos_v_version_modulos_lecciones_parent_id_idx" ON "_cursos_v_version_modulos_lecciones" USING btree ("_parent_id");
  CREATE INDEX "_cursos_v_version_modulos_lecciones_pdf_idx" ON "_cursos_v_version_modulos_lecciones" USING btree ("pdf_id");
  CREATE INDEX "_cursos_v_version_modulos_order_idx" ON "_cursos_v_version_modulos" USING btree ("_order");
  CREATE INDEX "_cursos_v_version_modulos_parent_id_idx" ON "_cursos_v_version_modulos" USING btree ("_parent_id");
  CREATE INDEX "_cursos_v_parent_idx" ON "_cursos_v" USING btree ("parent_id");
  CREATE INDEX "_cursos_v_version_version__order_idx" ON "_cursos_v" USING btree ("version__order");
  CREATE INDEX "_cursos_v_version_version_slug_idx" ON "_cursos_v" USING btree ("version_slug");
  CREATE INDEX "_cursos_v_version_version_portada_idx" ON "_cursos_v" USING btree ("version_portada_id");
  CREATE INDEX "_cursos_v_version_version_updated_at_idx" ON "_cursos_v" USING btree ("version_updated_at");
  CREATE INDEX "_cursos_v_version_version_created_at_idx" ON "_cursos_v" USING btree ("version_created_at");
  CREATE INDEX "_cursos_v_version_version__status_idx" ON "_cursos_v" USING btree ("version__status");
  CREATE INDEX "_cursos_v_created_at_idx" ON "_cursos_v" USING btree ("created_at");
  CREATE INDEX "_cursos_v_updated_at_idx" ON "_cursos_v" USING btree ("updated_at");
  CREATE INDEX "_cursos_v_latest_idx" ON "_cursos_v" USING btree ("latest");
  CREATE INDEX "matriculas_alumno_idx" ON "matriculas" USING btree ("alumno_id");
  CREATE INDEX "matriculas_curso_idx" ON "matriculas" USING btree ("curso_id");
  CREATE UNIQUE INDEX "matriculas_stripe_sesion_idx" ON "matriculas" USING btree ("stripe_sesion");
  CREATE INDEX "matriculas_stripe_pago_idx" ON "matriculas" USING btree ("stripe_pago");
  CREATE INDEX "matriculas_updated_at_idx" ON "matriculas" USING btree ("updated_at");
  CREATE INDEX "matriculas_created_at_idx" ON "matriculas" USING btree ("created_at");
  CREATE INDEX "alumnos_sessions_order_idx" ON "alumnos_sessions" USING btree ("_order");
  CREATE INDEX "alumnos_sessions_parent_id_idx" ON "alumnos_sessions" USING btree ("_parent_id");
  CREATE INDEX "alumnos_updated_at_idx" ON "alumnos" USING btree ("updated_at");
  CREATE INDEX "alumnos_created_at_idx" ON "alumnos" USING btree ("created_at");
  CREATE UNIQUE INDEX "alumnos_email_idx" ON "alumnos" USING btree ("email");
  CREATE INDEX "documentos_updated_at_idx" ON "documentos" USING btree ("updated_at");
  CREATE INDEX "documentos_created_at_idx" ON "documentos" USING btree ("created_at");
  CREATE UNIQUE INDEX "documentos_filename_idx" ON "documentos" USING btree ("filename");
  CREATE INDEX "mensajes_updated_at_idx" ON "mensajes" USING btree ("updated_at");
  CREATE INDEX "mensajes_created_at_idx" ON "mensajes" USING btree ("created_at");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_eventos_id_idx" ON "payload_locked_documents_rels" USING btree ("eventos_id");
  CREATE INDEX "payload_locked_documents_rels_libros_id_idx" ON "payload_locked_documents_rels" USING btree ("libros_id");
  CREATE INDEX "payload_locked_documents_rels_traducciones_id_idx" ON "payload_locked_documents_rels" USING btree ("traducciones_id");
  CREATE INDEX "payload_locked_documents_rels_colaboraciones_id_idx" ON "payload_locked_documents_rels" USING btree ("colaboraciones_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_cursos_id_idx" ON "payload_locked_documents_rels" USING btree ("cursos_id");
  CREATE INDEX "payload_locked_documents_rels_matriculas_id_idx" ON "payload_locked_documents_rels" USING btree ("matriculas_id");
  CREATE INDEX "payload_locked_documents_rels_alumnos_id_idx" ON "payload_locked_documents_rels" USING btree ("alumnos_id");
  CREATE INDEX "payload_locked_documents_rels_documentos_id_idx" ON "payload_locked_documents_rels" USING btree ("documentos_id");
  CREATE INDEX "payload_locked_documents_rels_mensajes_id_idx" ON "payload_locked_documents_rels" USING btree ("mensajes_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_alumnos_id_idx" ON "payload_preferences_rels" USING btree ("alumnos_id");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "eventos" CASCADE;
  DROP TABLE "libros_premios" CASCADE;
  DROP TABLE "libros_enlaces" CASCADE;
  DROP TABLE "libros" CASCADE;
  DROP TABLE "_libros_v_version_premios" CASCADE;
  DROP TABLE "_libros_v_version_enlaces" CASCADE;
  DROP TABLE "_libros_v" CASCADE;
  DROP TABLE "traducciones" CASCADE;
  DROP TABLE "colaboraciones" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "cursos_modulos_lecciones" CASCADE;
  DROP TABLE "cursos_modulos" CASCADE;
  DROP TABLE "cursos" CASCADE;
  DROP TABLE "_cursos_v_version_modulos_lecciones" CASCADE;
  DROP TABLE "_cursos_v_version_modulos" CASCADE;
  DROP TABLE "_cursos_v" CASCADE;
  DROP TABLE "matriculas" CASCADE;
  DROP TABLE "alumnos_sessions" CASCADE;
  DROP TABLE "alumnos" CASCADE;
  DROP TABLE "documentos" CASCADE;
  DROP TABLE "mensajes" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TYPE "public"."enum_eventos_fecha_tz";
  DROP TYPE "public"."enum_libros_status";
  DROP TYPE "public"."enum__libros_v_version_status";
  DROP TYPE "public"."enum_cursos_status";
  DROP TYPE "public"."enum__cursos_v_version_status";
  DROP TYPE "public"."enum_matriculas_estado";
  DROP TYPE "public"."enum_matriculas_origen";
  DROP TYPE "public"."enum_users_rol";`)
}

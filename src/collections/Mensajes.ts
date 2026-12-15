import type { CollectionConfig } from 'payload'

import { nadie, personal } from '@/access'
import { correoContacto } from '@/lib/correos'

/**
 * Mensajes del formulario de contacto.
 * Se crean solo desde el servidor (acción del formulario); la API pública no puede
 * crearlos ni leerlos.
 */
export const Mensajes: CollectionConfig = {
  slug: 'mensajes',
  labels: {
    singular: 'Mensaje',
    plural: 'Mensajes',
  },
  admin: {
    hideAPIURL: true,
    group: 'Administración',
    useAsTitle: 'nombre',
    defaultColumns: ['nombre', 'email', 'createdAt'],
    description: 'Mensajes recibidos desde el formulario de contacto de la web.',
  },
  access: {
    create: nadie,
    read: personal,
    update: nadie,
    delete: personal,
  },
  hooks: {
    afterChange: [
      // Aviso por correo de cada mensaje nuevo, si hay una dirección configurada.
      async ({ doc, operation, req }) => {
        const destino = process.env.CONTACT_TO

        if (operation !== 'create' || !destino) return doc

        try {
          await req.payload.sendEmail({
            to: destino,
            replyTo: doc.email,
            subject: correoContacto.asunto(doc.nombre),
            html: correoContacto.html(doc),
          })
        } catch (error) {
          // El mensaje ya está guardado en el panel: un fallo del correo no lo pierde.
          req.payload.logger.error({ err: error }, 'No se pudo avisar por correo de un mensaje.')
        }

        return doc
      },
    ],
  },
  fields: [
    {
      name: 'nombre',
      label: 'Nombre',
      type: 'text',
      required: true,
      maxLength: 120,
    },
    {
      name: 'email',
      label: 'Correo electrónico',
      type: 'email',
      required: true,
    },
    {
      name: 'mensaje',
      label: 'Mensaje',
      type: 'textarea',
      required: true,
      maxLength: 5000,
    },
  ],
}

import type { CollectionConfig } from 'payload'

import { cualquiera, personal } from '@/access'
import { revalidar } from '@/hooks/revalidar'
import { validarEnlace } from '@/lib/validar'

export const zonaPorDefecto = 'Europe/Madrid'

export const Eventos: CollectionConfig = {
  slug: 'eventos',
  typescript: { interface: 'Evento' },
  labels: {
    singular: 'Evento',
    plural: 'Agenda',
  },
  admin: {
    hideAPIURL: true,
    group: 'Contenido',
    useAsTitle: 'titulo',
    defaultColumns: ['titulo', 'fecha', 'ciudad', 'lugar'],
    description:
      'Presentaciones, charlas y encuentros. La web solo muestra los próximos: cada evento deja de verse solo cuando pasa su fecha.',
  },
  defaultSort: '-fecha',
  access: {
    read: cualquiera,
    create: personal,
    update: personal,
    delete: personal,
  },
  hooks: revalidar('eventos'),
  fields: [
    {
      name: 'titulo',
      label: 'Título',
      type: 'text',
      required: true,
      maxLength: 200,
    },
    {
      name: 'fecha',
      label: 'Fecha y hora',
      type: 'date',
      required: true,
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
          displayFormat: "d 'de' MMMM 'de' yyyy, HH:mm",
          timeFormat: 'HH:mm',
          timeIntervals: 15,
        },
        description: 'Hora local del lugar donde se celebra.',
      },
      timezone: {
        defaultTimezone: zonaPorDefecto,
        required: true,
        supportedTimezones: [
          { label: 'España peninsular', value: 'Europe/Madrid' },
          { label: 'Canarias', value: 'Atlantic/Canary' },
          { label: 'Lisboa y Londres', value: 'Europe/London' },
          { label: 'Ciudad de México', value: 'America/Mexico_City' },
          { label: 'Bogotá y Lima', value: 'America/Bogota' },
          { label: 'Santiago de Chile', value: 'America/Santiago' },
          { label: 'Buenos Aires', value: 'America/Argentina/Buenos_Aires' },
          { label: 'Nueva York', value: 'America/New_York' },
        ],
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'ciudad',
          label: 'Ciudad',
          type: 'text',
          required: true,
          maxLength: 80,
        },
        {
          name: 'lugar',
          label: 'Lugar',
          type: 'text',
          required: true,
          maxLength: 160,
          admin: {
            description: 'Librería, biblioteca, festival…',
          },
        },
      ],
    },
    {
      name: 'enlace',
      label: 'Enlace',
      type: 'text',
      validate: validarEnlace,
      admin: {
        description: 'Opcional. Página con más información o con las entradas.',
      },
    },
  ],
}

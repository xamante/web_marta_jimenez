/**
 * Carga inicial a mano: `pnpm seed`. En producción no hace falta: la web la hace sola la
 * primera vez que arranca con la base de datos vacía (ver `onInit` en `payload.config.ts`).
 */
import config from '@payload-config'
import { getPayload } from 'payload'

import { cargarContenidoInicial } from './cargar'

const payload = await getPayload({ config })

await cargarContenidoInicial(payload)

process.exit(0)

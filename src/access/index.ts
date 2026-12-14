import type { Access, FieldAccess } from 'payload'

/** Cualquier visitante, con o sin sesión. */
export const cualquiera: Access = () => true

/** Cualquier persona con sesión en el panel: la autora o el técnico. */
export const conSesion: Access = ({ req }) => Boolean(req.user)

/** Solo el técnico: usuarios y ajustes delicados. */
export const soloTecnico: Access = ({ req }) => req.user?.rol === 'tecnico'

export const soloTecnicoEnCampo: FieldAccess = ({ req }) => req.user?.rol === 'tecnico'

/** El técnico ve a todos los usuarios; la autora, solo su propia cuenta. */
export const tecnicoOPropiaCuenta: Access = ({ req }) => {
  if (!req.user) return false
  if (req.user.rol === 'tecnico') return true

  return { id: { equals: req.user.id } }
}

/** Con sesión se ve todo; sin sesión, solo lo publicado. */
export const publicadoOConSesion: Access = ({ req }) => {
  if (req.user) return true

  return { _status: { equals: 'published' } }
}

import type { Access, FieldAccess, PayloadRequest } from 'payload'

type Usuario = PayloadRequest['user']

/**
 * Hay dos clases de cuenta: el personal del panel (`users`: autora y técnico) y el
 * alumnado de los cursos (`alumnos`). Una sesión de alumnado nunca da permisos de panel.
 */
export const esPersonal = (usuario: Usuario) => usuario?.collection === 'users'
export const esAlumno = (usuario: Usuario) => usuario?.collection === 'alumnos'
export const esTecnico = (usuario: Usuario) =>
  usuario?.collection === 'users' && usuario.rol === 'tecnico'

/** Cualquier visitante, con o sin sesión. */
export const cualquiera: Access = () => true

/** Nadie desde fuera: solo el propio servidor. */
export const nadie: Access = () => false

/** Personal del panel: la autora o el técnico. */
export const personal: Access = ({ req }) => esPersonal(req.user)

export const personalEnCampo: FieldAccess = ({ req }) => esPersonal(req.user)

/** Solo el técnico: usuarios y ajustes delicados. */
export const soloTecnico: Access = ({ req }) => esTecnico(req.user)

export const soloTecnicoEnCampo: FieldAccess = ({ req }) => esTecnico(req.user)

/** El técnico ve a todo el personal; la autora, solo su propia cuenta. */
export const tecnicoOPropiaCuenta: Access = ({ req }) => {
  if (!esPersonal(req.user) || !req.user) return false
  if (esTecnico(req.user)) return true

  return { id: { equals: req.user.id } }
}

/** El personal ve todo; el resto, solo lo publicado. */
export const publicadoOPersonal: Access = ({ req }) => {
  if (esPersonal(req.user)) return true

  return { _status: { equals: 'published' } }
}

/** El personal ve a todo el alumnado; cada alumna o alumno, solo su cuenta. */
export const personalOPropiaCuentaDeAlumno: Access = ({ req }) => {
  if (esPersonal(req.user)) return true
  if (esAlumno(req.user) && req.user) return { id: { equals: req.user.id } }

  return false
}

/** El personal ve todas las matrículas; cada alumna o alumno, solo las suyas. */
export const personalOPropiasMatriculas: Access = ({ req }) => {
  if (esPersonal(req.user)) return true
  if (esAlumno(req.user) && req.user) return { alumno: { equals: req.user.id } }

  return false
}

/**
 * Datos de la titular de la web para los textos legales.
 *
 * Mientras `revisado` sea `false`, las páginas legales avisan de que son un borrador y
 * no se indexan. Antes del lanzamiento: rellenar los datos con la gestoría, revisar los
 * tres textos y poner `revisado` en `true`.
 */
export const legal = {
  revisado: false,
  actualizado: '2026-12-15',
  titular: {
    nombre: '',
    nif: '',
    domicilio: '',
    correo: '',
  },
}

const pendiente = (valor: string, que: string) => valor.trim() || `[pendiente: ${que}]`

export const titular = {
  nombre: pendiente(legal.titular.nombre, 'nombre y apellidos o razón social'),
  nif: pendiente(legal.titular.nif, 'NIF'),
  domicilio: pendiente(legal.titular.domicilio, 'domicilio'),
  correo: pendiente(legal.titular.correo, 'correo de contacto'),
}

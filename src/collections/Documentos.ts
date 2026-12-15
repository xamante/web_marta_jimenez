import type { Access, CollectionConfig, Where } from 'payload'

import { esAlumno, esPersonal, personal } from '@/access'
import { carpetaDeArchivos } from '@/lib/almacen'

/**
 * Un PDF solo se sirve a quien puede verlo: el personal, quien tiene matrícula activa en
 * un curso que lo usa y, si está en una lección de muestra de un curso publicado, cualquiera.
 */
const leerDocumento: Access = async ({ req }) => {
  if (esPersonal(req.user)) return true

  const condiciones: Where[] = [{ _status: { equals: 'published' } }]
  let cursosMatriculados: (number | string)[] = []

  if (esAlumno(req.user) && req.user) {
    const { docs } = await req.payload.find({
      collection: 'matriculas',
      where: { and: [{ alumno: { equals: req.user.id } }, { estado: { equals: 'activa' } }] },
      depth: 0,
      pagination: false,
      req,
    })

    cursosMatriculados = docs.map((matricula) =>
      typeof matricula.curso === 'object' ? matricula.curso.id : matricula.curso,
    )
  }

  const { docs: cursos } = await req.payload.find({
    collection: 'cursos',
    where: { and: condiciones },
    depth: 0,
    pagination: false,
    req,
  })

  const permitidos = new Set<number | string>()

  for (const curso of cursos) {
    const matriculado = cursosMatriculados.includes(curso.id)

    for (const modulo of curso.modulos ?? []) {
      for (const leccion of modulo.lecciones ?? []) {
        if (!leccion.pdf || !(matriculado || leccion.muestra)) continue

        permitidos.add(typeof leccion.pdf === 'object' ? leccion.pdf.id : leccion.pdf)
      }
    }
  }

  return permitidos.size ? { id: { in: [...permitidos] } } : false
}

export const Documentos: CollectionConfig = {
  slug: 'documentos',
  typescript: { interface: 'Documento' },
  labels: {
    singular: 'Documento',
    plural: 'Documentos',
  },
  admin: {
    hideAPIURL: true,
    group: 'Cursos',
    description:
      'PDFs de las lecciones. No tienen dirección pública: solo los descarga quien tiene acceso al curso.',
  },
  access: {
    read: leerDocumento,
    create: personal,
    update: personal,
    delete: personal,
  },
  fields: [],
  upload: {
    mimeTypes: ['application/pdf'],
    staticDir: carpetaDeArchivos('documentos'),
  },
}

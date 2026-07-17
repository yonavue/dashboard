import type { RecordStatus, UserRecord } from '@/models/users/record.types'

type RecordDetail = UserRecord & {
  fechaCreacion: string
  fechaActualizacion: string
  fechaUltimoContacto: string
  contactoResponsable: string
  cargoContacto: string
  empresa: string
  direccion: string
  observaciones: string
}

const recordDetailsMock: RecordDetail[] = [
  {
    id: 'rec-001',
    codigo: 'USR-1001',
    nombre: 'Ana Torres',
    documento: '10012001',
    correo: 'ana.torres@empresa.com',
    telefono: '+57 300 111 2233',
    estado: 'activo',
    fechaCreacion: '2026-06-02',
    fechaActualizacion: '2026-07-10',
    fechaUltimoContacto: '2026-07-12',
    contactoResponsable: 'Andrea Suarez',
    cargoContacto: 'Ejecutiva Comercial',
    empresa: 'Legendaryum SAS',
    direccion: 'Calle 85 # 12-44, Bogota',
    observaciones:
      'Cliente con alta probabilidad de conversion. Solicito seguimiento semanal y propuesta comercial detallada.',
  },
  {
    id: 'rec-002',
    codigo: 'USR-1002',
    nombre: 'Carlos Perez',
    documento: '10022002',
    correo: 'carlos.perez@empresa.com',
    telefono: '+57 300 222 3344',
    estado: 'pendiente',
    fechaCreacion: '2026-05-18',
    fechaActualizacion: '2026-07-08',
    fechaUltimoContacto: '2026-07-09',
    contactoResponsable: 'Luisa Moreno',
    cargoContacto: 'Coordinadora de Cuenta',
    empresa: 'Innova Group',
    direccion: 'Carrera 15 # 90-21, Medellin',
    observaciones:
      'Pendiente validacion documental. Requiere confirmar presupuesto antes de avanzar al cierre.',
  },
  {
    id: 'rec-003',
    codigo: 'USR-1003',
    nombre: 'Laura Diaz',
    documento: '10032003',
    correo: 'laura.diaz@empresa.com',
    telefono: '+57 300 333 4455',
    estado: 'inactivo',
    fechaCreacion: '2026-04-27',
    fechaActualizacion: '2026-06-19',
    fechaUltimoContacto: '2026-06-01',
    contactoResponsable: 'Camilo Herrera',
    cargoContacto: 'Analista CRM',
    empresa: 'Grupo Horizonte',
    direccion: 'Avenida 6N # 28-55, Cali',
    observaciones:
      'Registro pausado por falta de respuesta. Mantener en base historica para futuras reactivaciones.',
  },
  {
    id: 'rec-004',
    codigo: 'USR-1004',
    nombre: 'Miguel Rojas',
    documento: '10042004',
    correo: 'miguel.rojas@empresa.com',
    telefono: '+57 300 444 5566',
    estado: 'activo',
    fechaCreacion: '2026-03-30',
    fechaActualizacion: '2026-07-13',
    fechaUltimoContacto: '2026-07-14',
    contactoResponsable: 'Valentina Ruiz',
    cargoContacto: 'Lider de Expansion',
    empresa: 'Andes Tech',
    direccion: 'Calle 10 # 43-12, Medellin',
    observaciones:
      'Cuenta activa con interes en ampliar cobertura regional. Se recomienda presentar roadmap trimestral.',
  },
  {
    id: 'rec-005',
    codigo: 'USR-1005',
    nombre: 'Sofia Martinez',
    documento: '10052005',
    correo: 'sofia.martinez@empresa.com',
    telefono: '+57 300 555 6677',
    estado: 'pendiente',
    fechaCreacion: '2026-06-12',
    fechaActualizacion: '2026-07-11',
    fechaUltimoContacto: '2026-07-11',
    contactoResponsable: 'Nicolas Vega',
    cargoContacto: 'Consultor Senior',
    empresa: 'Scale Partners',
    direccion: 'Carrera 7 # 70-88, Bogota',
    observaciones:
      'Pendiente reunion final con gerencia. Ya se compartio propuesta y comparativo de planes.',
  },
  {
    id: 'rec-006',
    codigo: 'USR-1006',
    nombre: 'Daniel Castro',
    documento: '10062006',
    correo: 'daniel.castro@empresa.com',
    telefono: '+57 300 666 7788',
    estado: 'inactivo',
    fechaCreacion: '2026-02-14',
    fechaActualizacion: '2026-05-22',
    fechaUltimoContacto: '2026-05-10',
    contactoResponsable: 'Paula Cardenas',
    cargoContacto: 'Customer Success',
    empresa: 'Blue Matrix',
    direccion: 'Calle 26 # 92-30, Bogota',
    observaciones:
      'Proceso detenido por reestructuracion interna del cliente. Revisar nuevamente en el proximo trimestre.',
  },
] satisfies RecordDetail[]

const recordStatusLabels: Record<RecordStatus, string> = {
  activo: 'Activo',
  pendiente: 'Pendiente',
  inactivo: 'Inactivo',
}

export { recordDetailsMock, recordStatusLabels }
export type { RecordDetail }

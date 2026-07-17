import type { UserRecord } from './record.types'

const userRecordsMock: UserRecord[] = [
  {
    id: 'rec-001',
    codigo: 'USR-1001',
    nombre: 'Ana Torres',
    documento: '10012001',
    correo: 'ana.torres@empresa.com',
    telefono: '+57 300 111 2233',
    estado: 'activo',
  },
  {
    id: 'rec-002',
    codigo: 'USR-1002',
    nombre: 'Carlos Perez',
    documento: '10022002',
    correo: 'carlos.perez@empresa.com',
    telefono: '+57 300 222 3344',
    estado: 'pendiente',
  },
  {
    id: 'rec-003',
    codigo: 'USR-1003',
    nombre: 'Laura Diaz',
    documento: '10032003',
    correo: 'laura.diaz@empresa.com',
    telefono: '+57 300 333 4455',
    estado: 'inactivo',
  },
  {
    id: 'rec-004',
    codigo: 'USR-1004',
    nombre: 'Miguel Rojas',
    documento: '10042004',
    correo: 'miguel.rojas@empresa.com',
    telefono: '+57 300 444 5566',
    estado: 'activo',
  },
  {
    id: 'rec-005',
    codigo: 'USR-1005',
    nombre: 'Sofia Martinez',
    documento: '10052005',
    correo: 'sofia.martinez@empresa.com',
    telefono: '+57 300 555 6677',
    estado: 'pendiente',
  },
  {
    id: 'rec-006',
    codigo: 'USR-1006',
    nombre: 'Daniel Castro',
    documento: '10062006',
    correo: 'daniel.castro@empresa.com',
    telefono: '+57 300 666 7788',
    estado: 'inactivo',
  },
]

export { userRecordsMock }

export const routes = {
  auth: {
    login: '/login',
  },

  contacts: {
    root: '/contactos',
  },

  records: {
    root: '/registros',
    create: '/registros/nuevo',
    detail: '/registros/:id',
  },

  statuses: {
    root: '/estados',
  },

  administration: {
    root: '/administracion',
  },
}

export function buildRecordDetailPath(recordId: string) {
  return routes.records.detail.replace(':id', recordId)
}

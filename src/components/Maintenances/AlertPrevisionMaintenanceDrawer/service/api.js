import { currentDate } from '@/utils/Dates'
import request from '@/utils/request'

export async function fetch(params) {
  return request('maintenanceprediction/v1/alert', {
    method: 'GET',
    params,
  })
}

export async function accept(id) {
  const DataProgramado = currentDate()
  return request('maintenanceprediction/v1/alert', {
    method: 'PUT',
    params: { PrevisaoManutencaoAlertaID: id, Aprovado: true, DataProgramado },
  })
}

export async function reject(id) {
  const DataProgramado = currentDate()
  return request('maintenanceprediction/v1/alert', {
    method: 'PUT',
    params: { PrevisaoManutencaoAlertaID: id, Aprovado: false, DataProgramado },
  })
}

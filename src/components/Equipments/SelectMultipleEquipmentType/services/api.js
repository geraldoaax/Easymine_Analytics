import request from '@/utils/request'

export async function fetchEquipmentsType(params) {
  return request('equipmentsType', {
    method: 'GET',
    params,
  })
}

import request from '@/utils/request'

export async function fetchEquipmentsClassification(params) {
  return request('equipment-classifications', {
    method: 'GET',
    params,
  })
}

import request from '@/utils/request'

export async function fetchEquipmentsModel(params) {
  return request('equipment-model', {
    method: 'GET',
    params,
  })
}

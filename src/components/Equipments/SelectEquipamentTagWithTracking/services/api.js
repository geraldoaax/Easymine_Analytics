import request from '@/utils/request'

export async function fetchSelectEquipmentTag(params) {
  return request('equipments-select-with-tracking', {
    method: 'GET',
    params,
  })
}

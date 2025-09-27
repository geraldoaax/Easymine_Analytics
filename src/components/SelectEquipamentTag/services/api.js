import request from '@/utils/request'

export async function fetchSelectEquipmentTag(params) {
  return request('equipments-select-tag', {
    method: 'GET',
    params,
  })
}

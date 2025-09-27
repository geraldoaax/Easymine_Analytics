import request from '@/utils/request'

export async function fetchSelectEquipmentTag(params) {
  return request('api/v1/equipments-deallocated', {
    method: 'GET',
    params,
  })
}

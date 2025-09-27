import request from '@/utils/request'

export async function fetch(params) {
  return request('activities-situation-bysectorid', {
    method: 'GET',
    params,
  })
}
export async function listEquipmentsFront(params) {
  return request('activities-equipments-front', {
    method: 'GET',
    params,
  })
}

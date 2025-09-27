import request from '@/utils/request'

export async function fetchSelectEquipmentTagNoInMaintenance(params) {
  return request('equipments-select-tag-not-in-maintenance', {
    method: 'GET',
    params,
  })
}

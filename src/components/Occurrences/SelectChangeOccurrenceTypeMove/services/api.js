import request from '@/utils/request'

export async function fetchOccurrences(params) {
  return request('occurrenceByEquipmentType', {
    method: 'GET',
    params,
  })
}

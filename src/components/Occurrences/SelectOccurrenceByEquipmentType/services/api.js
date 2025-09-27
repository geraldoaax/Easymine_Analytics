import request from '@/utils/request'

export async function fetchOccurrencesByEquipmentType({ equipmentTypeID }) {
  return request('occurrenceByEquipmentType', {
    method: 'GET',
    params: { equipmentTypeID },
  })
}

import request from '@/utils/request';

export async function fetchEquipmentsProprietary(params) {
  return request('equipment-proprietary', {
    method: 'GET',
    params
  });
}

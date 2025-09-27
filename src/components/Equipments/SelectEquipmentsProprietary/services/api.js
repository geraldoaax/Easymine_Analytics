import request from '@/utils/request';

export async function fetchEquipmentsProprietary() {
  return request('equipment-proprietary', {
    method: 'GET',
  });
}

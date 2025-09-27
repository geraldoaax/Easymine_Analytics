import request from '@/utils/request';

export async function fetchEquipmentsBrand() {
  return request('equipment-brand', {
    method: 'GET',
  });
}

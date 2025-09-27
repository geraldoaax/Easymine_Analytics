import request from '@/utils/request';

export async function fetchEquipmentOccurrence(params) {
  return request('equipment-ocorrence', {
    method: 'GET',
    params,
  });
}

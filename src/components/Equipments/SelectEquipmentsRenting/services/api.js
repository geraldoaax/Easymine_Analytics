import request from '@/utils/request';

export async function fetchEquipmentsRenting() {
  return request('equipment-renting', {
    method: 'GET',
  });
}

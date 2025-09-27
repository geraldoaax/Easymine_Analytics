import request from '@/utils/request';

export async function fetchEquipmentsTracking() {
  return request('equipment-tracking', {
    method: 'GET',
  });
}

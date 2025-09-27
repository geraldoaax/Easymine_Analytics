import request from '@/utils/request';

export async function fetch() {
  return request('equipment-operator-permission', {
    method: 'GET',
  });
}

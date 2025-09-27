import request from '@/utils/request';

export async function fetch(params) {
  return request('equipment-operation-with-dates', {
    method: 'GET',
    params,
  });
}

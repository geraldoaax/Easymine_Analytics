import request from '@/utils/request';

export async function fetchConditions() {
  return request('conditions', {
    method: 'GET',
  });
}

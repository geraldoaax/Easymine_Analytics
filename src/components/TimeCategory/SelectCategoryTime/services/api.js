import request from '@/utils/request';

export async function fetchTimeCategory() {
  return request('timeCategory', {
    method: 'GET',
  });
}

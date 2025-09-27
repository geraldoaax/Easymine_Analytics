import request from '@/utils/request';

export async function fetch() {
  return request('activities-group', {
    method: 'GET',
  });
}

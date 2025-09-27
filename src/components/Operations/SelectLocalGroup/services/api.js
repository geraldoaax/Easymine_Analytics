import request from '@/utils/request';

export async function fetchLocalGroup() {
  return request('fronts-local-groups', {
    method: 'GET',
  });
}

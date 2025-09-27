import request from '@/utils/request';

export async function fetchSectorsID() {
  return request('sectorsID', {
    method: 'GET',
  });
}

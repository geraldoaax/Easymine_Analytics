import request from '@/utils/request';

export async function listImages() {
  return request('image', {
    method: 'GET',
  });
}

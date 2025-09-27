import request from '@/utils/request';

export async function historic(params) {
  return request('historic', {
    method: 'GET',
    params,
  });
}

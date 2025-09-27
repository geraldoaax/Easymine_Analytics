import request from '@/utils/request';

export async function historic(params) {
  return request('historic-teor-lancto', {
    method: 'GET',
    params,
  });
}

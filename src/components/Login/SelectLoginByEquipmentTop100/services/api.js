import request from '@/utils/request';

export async function fetch(params) {
  return request('login-by-equipment-top100', {
    method: 'GET',
    params,
  });
}

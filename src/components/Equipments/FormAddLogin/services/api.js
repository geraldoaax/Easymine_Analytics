import request from '@/utils/request';

export async function add(params) {
  return request('login-insert', {
    method: 'POST',
    params,
  });
}

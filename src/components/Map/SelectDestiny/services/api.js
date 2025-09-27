import request from '@/utils/request'

export async function fetch(params) {
  return request('destiny', {
    method: 'GET',
    params,
  })
}

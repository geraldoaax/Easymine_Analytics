import request from '@/utils/request'

export async function fetch(params) {
  return request('source', {
    method: 'GET',
    params,
  })
}

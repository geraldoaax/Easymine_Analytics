import request from '@/utils/request'

export async function fetch(params) {
  return request('planning/source/v1/index', {
    method: 'GET',
    params,
  })
}

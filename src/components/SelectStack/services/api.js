import request from '@/utils/request'

export async function fetchData(params) {
  return request('planning/stack/v1/index', {
    method: 'GET',
    params,
  })
}

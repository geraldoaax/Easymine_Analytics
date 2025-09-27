import request from '@/utils/request'

export async function fetchData(params) {
  return request('courtyard/v1/index', {
    method: 'GET',
    params,
  })
}

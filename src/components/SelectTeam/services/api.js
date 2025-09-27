import request from '@/utils/request'

export async function fetchData(params) {
  return request('team', {
    method: 'GET',
    params,
  })
}

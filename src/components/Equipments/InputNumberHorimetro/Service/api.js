import request from '@/utils/request'

export async function fetchHourmeter(params) {
  return request('hourmeter', {
    method: 'GET',
    params,
  })
}

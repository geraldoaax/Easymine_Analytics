import request from '@/utils/request'

export async function fetchCyclos(params) {
  return request('cyclos', {
    method: 'GET',
    params,
  })
}

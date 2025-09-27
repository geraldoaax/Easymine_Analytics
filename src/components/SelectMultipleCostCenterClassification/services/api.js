import request from '@/utils/request'

export async function fetch(params) {
  return request('activities-center-cost-classification', {
    method: 'GET',
    params,
  })
}

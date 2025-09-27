import request from '@/utils/request'

export async function fetchActivityById(params) {
  return request('activitity-id', {
    method: 'GET',
    params,
  })
}

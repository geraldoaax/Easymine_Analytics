import request from '@/utils/request'

export async function fetch(params) {
  return request('operation/v1/activitys-services-actives', {
    method: 'GET',
    params,
  })
}

import request from '@/utils/request'

export async function fetch(params) {
  return request('activities-source-destiny', {
    method: 'GET',
    params,
  })
}

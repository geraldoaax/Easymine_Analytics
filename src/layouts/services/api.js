import request from '@/utils/request'

export async function getParameter(params) {
  return request('params/v1/id', {
    method: 'GET',
    params,
  })
}

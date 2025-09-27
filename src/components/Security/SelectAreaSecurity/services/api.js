import request from '@/utils/request'

export async function fetchSelectAreaSecurity(params) {
  return request('security-areas', {
    method: 'GET',
    params,
  })
}

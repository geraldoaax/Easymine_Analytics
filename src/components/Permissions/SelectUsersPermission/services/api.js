import request from '@/utils/request'

export async function fetchSectorPermissionByUserId(params) {
  return request('users-grouppermission', {
    method: 'GET',
    params,
  })
}

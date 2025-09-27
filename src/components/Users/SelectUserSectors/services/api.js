import request from '@/utils/request'

export async function fetchSectorPermissionByUserId(params) {
  return request('user-sectors-permission-userID', {
    method: 'GET',
    params,
  })
}

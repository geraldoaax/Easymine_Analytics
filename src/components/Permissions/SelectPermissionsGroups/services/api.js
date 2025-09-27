import request from '@/utils/request'

export async function fetchSectorPermissionByUserId() {
  return request('permissionGroup', {
    method: 'GET',
  })
}

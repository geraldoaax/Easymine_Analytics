import request from '@/utils/request'

export async function fetchUserId() {
  return request('users', {
    method: 'GET',
  })
}

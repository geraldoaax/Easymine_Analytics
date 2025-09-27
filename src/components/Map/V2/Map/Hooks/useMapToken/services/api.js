import request from '@/utils/request'

export async function getToken() {
  return request('map/v1/map-token', {
    method: 'GET',
  })
}
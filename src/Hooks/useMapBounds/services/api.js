import request from '@/utils/request'

export async function getCoords() {
  return request('api/v1/geo-process/coords')
}

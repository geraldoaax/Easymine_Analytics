import request from '@/utils/request'

export async function getTrackPositions(params) {
  return request('map/v1/historic-position', {
    method: 'GET',
    params,
  })
}

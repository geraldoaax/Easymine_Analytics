import request from '@/utils/request'

export async function fetchSector(params) {
  return request('sectorsID', {
    method: 'GET',
    params,
  })
}

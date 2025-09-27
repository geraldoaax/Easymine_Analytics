import request from '@/utils/request'

export async function listAreas(params) {
  return request('freightTerminal/areas/v1/index', {
    method: 'GET',
    params,
  })
}
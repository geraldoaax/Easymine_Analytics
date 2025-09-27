import request from '@/utils/request'

export async function fetch(params) {
  return request('freightTerminal/areaOriginsAssociation/v1/origins', {
    method: 'GET',
    params,
  })
}

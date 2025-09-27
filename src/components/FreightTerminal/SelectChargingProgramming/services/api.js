import request from '@/utils/request'

export async function list(params) {
  return request('freightTerminal/chargingProgramming/v1/index-select', {
    method: 'GET',
    params,
  })
}

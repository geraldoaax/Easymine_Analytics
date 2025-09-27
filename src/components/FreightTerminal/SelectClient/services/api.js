import request from '@/utils/request'

export async function listClients(params) {
  return request('freightTerminal/client/v1/index', {
    method: 'GET',
    params,
  })
}
import request from '@/utils/request'
// import { payload } from './mock'
import { ClientType, ClientListParams } from './types'

const PREFIX = 'freightTerminal/client/v1'

/**
 * 
 * @param {ClientListParams} params
 * @returns {Promise<ClientType[] | undefined>}
 */
export async function list(params) {

  // return Promise.resolve(payload)

  return request(PREFIX + '/index-select', {
    method: 'GET',
    params,
  })
}

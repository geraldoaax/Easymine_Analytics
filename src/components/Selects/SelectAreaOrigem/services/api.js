import request from '@/utils/request'
import { AreaOrigemType, AreaOrigemListParams } from './types'

const PREFIX = '/freightTerminal/areaOriginsAssociation/v1'

/**
 * 
 * @param {AreaOrigemListParams} params
 * @returns {Promise<AreaOrigemType[] | undefined>}
 */
export async function list(params) {

  return request(PREFIX + '/index-select', {
    method: 'GET',
    params,
  })
}

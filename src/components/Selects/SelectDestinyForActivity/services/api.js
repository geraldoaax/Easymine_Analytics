import request from '@/utils/request'
import { DestinyType, DestinyListParams } from './types'

/**
 * 
 * @param {DestinyListParams} params
 * @returns {Promise<{ data: DestinyType[] } | undefined>}
 */
export async function list(params) {
  return request('planning/destiny/v1/index', {
    method: 'GET',
    params,
  })
}

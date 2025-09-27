import request from '@/utils/request'
import { SelectStackWithBreakType, SelectStackWithBreakListParams } from './types'

const PREFIX = '/planning/v1/stack'

/**
 * 
 * @param {SelectStackWithBreakListParams} params
 * @returns {Promise<SelectStackWithBreakType[] | undefined>}
 */
export async function list(params) {

  return request(PREFIX + '/index-stack-break-status', {
    method: 'GET',
    params,
  })
}

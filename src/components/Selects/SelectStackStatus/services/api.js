import request from '@/utils/request'
import { SelectStackStatusType, SelectStackStatusListParams } from './types'

const PREFIX = '/planning/v1/stack'

/**
 * 
 * @param {SelectStackStatusListParams} params
 * @returns {Promise<SelectStackStatusType[] | undefined>}
 */
export async function list(params) {

  return request(PREFIX + '/index-stack-status', {
    method: 'GET',
    params,
  })
}

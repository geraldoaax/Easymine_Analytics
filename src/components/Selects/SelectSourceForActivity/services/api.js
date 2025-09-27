import request from '@/utils/request'
import { SourceType, SourceListParams } from './types'


/**
 * 
 * @param {SourceListParams} params 
 * @returns {Promise<SourceType[]>}
 */
export async function list(params) {
  return request('planning/source/v1/index', {
    method: 'GET',
    params,
  })
}

import request from '@/utils/request'
import { TWeightingManagerValidity } from './types'

/**
 *  
 * @returns {Promise<TWeightingManagerValidity[]>}
 */
export async function fetchValidity() {
  return request('operation/v1/weighting-manager/validity', {
    method: 'GET',
  })
}

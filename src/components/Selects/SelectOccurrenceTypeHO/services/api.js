import request from '@/utils/request'
import { OccurrenceTypeListParams, OccurrenceType } from './types'


/**
 * 
 * @param {OccurrenceTypeListParams} params 
 * @returns {Promise<OccurrenceType[]>}
 */
export async function list(params) {
  return request('occurrenceTypeSelectHO', {
    method: 'GET',
    params,
  })
}

import request from '@/utils/request'
import { ActivityClassificationListParams, ActivityClassification } from './types'


/**
 * 
 * @param {ActivityClassificationListParams} params 
 * @returns {Promise<ActivityClassification[]>}
 */
export async function list(params) {
  return request('activities-center-cost-classification', {
    method: 'GET',
    params,
  })
}

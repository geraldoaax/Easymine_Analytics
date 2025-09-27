import request from '@/utils/request'
// import { payload } from './mock'
import { FailureClassType, FailureClassTypeParams } from './types'

/**
 * 
 * @param {FailureClassTypeParams} params
 * @returns {Promise<FailureClassType[] | undefined>}
 */
export async function list(params) {

  // return Promise.resolve(payload)

  return request('/maintenance-failure-class-index-select', {
    method: 'GET',
    params,
  })
}

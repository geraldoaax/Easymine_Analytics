import request from '@/utils/request'
// import { payload } from './mock'
import { CheckListType, CheckListParams } from './types'

const PREFIX = ''

/**
 * 
 * @param {CheckListParams} params
 * @returns {Promise<CheckListType[] | undefined>}
 */
export async function list(params) {

  // return Promise.resolve(payload)

  return request(PREFIX + '/index-select-checklist', {
    method: 'GET',
    params,
  })
}

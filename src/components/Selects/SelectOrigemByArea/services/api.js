import request from '@/utils/request'
// import { payload } from './mock'
import { OrigemByAreaType, OrigemByAreaListParams } from './types'

const PREFIX = 'planning/source/v1'

/**
 * 
 * @param {OrigemByAreaListParams} params
 * @returns {Promise<OrigemByAreaType[] | undefined>}
 */
export async function list(params) {

  // return Promise.resolve(payload)

  return request(PREFIX + '/get-by-areaid', {
    method: 'GET',
    params,
  })
}

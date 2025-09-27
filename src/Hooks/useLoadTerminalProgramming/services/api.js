import request from '@/utils/request'
import { ProgrammingType } from './types'

/**
 * 
 * @param {number} id 
 * @returns {Promise<ProgrammingType[]>}
 */
export async function getProgrammingById() {
  return request('freightTerminal/chargingProgramming/v1/index-by-programming-id', {
    method: 'GET',
  })
}

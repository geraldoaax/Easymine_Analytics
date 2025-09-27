import request from '@/utils/request'
import { MachineDestinationResultType } from './types'

const PREFIX = '/freightTerminal/chargingProgramming/v1'

/**
 * 
 * @returns {Promise<MachineDestinationResultType>}
 */
export async function list(params) {

  return request(PREFIX + '/machines-destinations', {
    method: 'GET',
    params,
  })
}

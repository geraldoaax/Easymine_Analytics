import request from '@/utils/request'
import { TOmissionResponse, TOmissionAlertConfirmResponse } from './types'

const PREFIX = 'operation/v1/omission-alerts'

/**
 * 
 * @param {Object} params
 * @param {number} params.page
 * @param {number} params.perPage
 * @returns {Promise<TOmissionResponse>}
 */
export async function fetch({
  page,
  perPage,
}) {
  return request(PREFIX + '/list-alerts', {
    method: 'GET',
    params: {
      page,
      perPage,
    }
  })
}



/**
 * @param {number} id
 * @param {bigint} controlHourIdd
 * @returns {Promise<TOmissionAlertConfirmResponse | null>}
 */
export async function confirm(id, occurenceAlertId) {
  return request(PREFIX + '/disable-alert', {
    method: 'POST',
    params: { id, occurenceAlertId },
  })
}

/**
 * @returns {Promise<{message:string}>}
 */
export async function confirmAll() {
  return request(PREFIX + '/disable-all', {
    method: 'POST',
  })
}

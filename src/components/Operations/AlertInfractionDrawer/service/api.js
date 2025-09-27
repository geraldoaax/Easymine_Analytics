import request from '@/utils/request'
import { TInfractionAlertResponse, TInfractionAlertConfirmResponse } from './types'



/**
 * 
 * @param {Object} params
 * @param {number} params.page
 * @param {number} params.perPage
 * @returns {Promise<TInfractionAlertResponse>}
 */
export async function fetch({
  page,
  perPage,
}) {
  return request('operation/v1/infraction-alerts/list', {
    method: 'GET',
    params: {
      page,
      perPage,
    }
  })
}


/**
 * @param {number} id
 * @returns {Promise<TInfractionAlertConfirmResponse | null>}
 */
export async function confirm(id) {
  return request('operation/v1/infraction-alerts/confirm', {
    method: 'POST',
    params: { id },
  })
}

/**
 * @returns {Promise<{message:string}>}
 */
export async function confirmAll() {
  return request('operation/v1/infraction-alerts/confirm-all', {
    method: 'POST',
  })
}

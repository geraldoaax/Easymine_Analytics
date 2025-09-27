import request from '@/utils/request'
import { TLoadingTippingOutFenceAlertResponse, TLoadingTippingOutFenceAlertConfirmResponse } from './types'

const PREFIX = 'operation/v1/fence-alerts'

/**
 * 
 * @param {Object} params
 * @param {number} params.page
 * @param {number} params.perPage
 * @returns {Promise<TLoadingTippingOutFenceAlertResponse>}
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
 * @returns {Promise<TLoadingTippingOutFenceAlertConfirmResponse | null>}
 */
export async function confirm(id) {
  return request(PREFIX + '/disable-alert', {
    method: 'POST',
    params: { id },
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

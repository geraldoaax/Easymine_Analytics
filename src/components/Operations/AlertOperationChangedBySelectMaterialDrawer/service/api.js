import request from '@/utils/request'
import { TSelectMaterialAlertResponse, TSelectMaterialAlertConfirmResponse } from './types'

const PREFIX = 'operation/v1/operation-alerts'

/**
 * 
 * @param {Object} params
 * @param {number} params.page
 * @param {number} params.perPage
 * @returns {Promise<TSelectMaterialAlertResponse>}
 */
export async function fetch({
  page,
  perPage,
}) {
  return request(PREFIX + '/list-alerts-select-material', {
    method: 'GET',
    params: {
      page,
      perPage,
    }
  })
}


/**
 * @param {number} id
 * @returns {Promise<TSelectMaterialAlertConfirmResponse | null>}
 */
export async function confirm(id) {
  return request(PREFIX + '/disable-alert-select-material', {
    method: 'POST',
    params: { id },
  })
}

/**
 * @returns {Promise<{message:string}>}
 */
export async function confirmAll() {
  return request(PREFIX + '/disable-all-alert-select-material', {
    method: 'POST',
  })
}

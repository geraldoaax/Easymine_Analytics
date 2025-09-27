import requestReport from '@/utils/requestReport'
import request from '@/utils/request'
import { SOURCE_DATA_URL, SOURCE_DATA_URL_EXTRA } from '../Settings/Constants'

export async function fetch(params) {
  return requestReport(SOURCE_DATA_URL, {
    method: 'GET',
    params,
  })
}

export async function disregardFetch(params) {
  return request('equipment-controlhours-disregard', {
    method: 'GET',
    params,
  })
}

export async function getCycleDMTMovable(params) {
  return request('controllhour-calc-dmt-movable', {
    method: 'GET',
    params,
  })
}

export async function getParameter(params) {
  return request('params/v1/id', {
    method: 'GET',
    params,
  })
}

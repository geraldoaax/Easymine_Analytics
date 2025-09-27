import requestReport from '@/utils/requestReport'
import request from '@/utils/request'
import { SOURCE_DATA_URL } from '../Settings/Constants'

export async function fetchReport(params) {
  return requestReport(SOURCE_DATA_URL, {
    method: 'POST',
    params,
  })
}

export async function fetchLogos() {
  return request('/configuration/logos/v1/index', {
    method: 'GET',
  })
}

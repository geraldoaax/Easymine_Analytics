import request from '@/utils/request'
import requestReport from '@/utils/requestReport'
import { SOURCE_DATA_URL } from '../Settings/Constants'

export async function fetch(params) {
  return requestReport(SOURCE_DATA_URL + '/index', {
    method: 'POST',
    params,
  })
}

export async function fetchIndicators(params) {
  return requestReport(SOURCE_DATA_URL + '/index-indicators', {
    method: 'POST',
    params,
  })
}

export async function getParameterImportPeriod() {
  return request('/operation/productionGoals/v1/period-import-parameter', {
    method: 'GET',
  })
}

export async function getParameterCostCenterClass() {
  return request(
    '/operation/productionGoals/v1/cost-center-classification-parameter',
    {
      method: 'GET',
    }
  )
}

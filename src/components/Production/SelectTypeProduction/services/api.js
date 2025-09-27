import request from '@/utils/request'

export async function fetchProductionTypeCostCenter(params) {
  return request('productionType-cost-center-active', {
    method: 'GET',
    params,
  })
}

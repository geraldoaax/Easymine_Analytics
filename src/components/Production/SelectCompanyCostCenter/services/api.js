import request from '@/utils/request'

export async function fetchCompanyCostCenter(params) {
  return request('company-cost-center-active', {
    method: 'GET',
    params,
  })
}

import request from '@/utils/request'

export async function getDrillingPlans(params) {
  return request('operation/drilling-plans/v1/index-plans', {
    method: 'GET',
    params
  })
}

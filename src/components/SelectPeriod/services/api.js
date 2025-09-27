import request from '@/utils/request'

export async function getPeriods(params) {
  return request('operation/periods/v1/index', {
    method: 'GET',
    params
  })
}

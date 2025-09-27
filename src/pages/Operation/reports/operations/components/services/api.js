import requestReport from '@/utils/requestReport'

export async function fetch(params) {
  return requestReport('report/operation/v1/operations', {
    method: 'POST',
    params,
  })
}

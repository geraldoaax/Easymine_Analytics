import requestReport from '@/utils/requestReport'
//import request from '@/utils/request'

export async function fetch(params) {
  return requestReport('report/operation/v1/speed-anomaly', {
    method: 'POST',
    params,
  })
}

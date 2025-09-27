import requestReport from '@/utils/requestReport'

const URL_BASE = 'report/export/v1'

export async function getAlerts(params) {
  return requestReport(URL_BASE + '/alerts', {
    method: 'POST',
    params,
  })
}

export async function deleteAlert(params) {
  return requestReport(URL_BASE + '/alerts-disable', {
    method: 'POST',
    params,
  })
}

export async function sendRequestUrl(params) {
  return requestReport(URL_BASE + '/request-url', {
    method: 'POST',
    params,
  })
}

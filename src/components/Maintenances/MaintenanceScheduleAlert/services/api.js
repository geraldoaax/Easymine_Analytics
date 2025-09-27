import request from '@/utils/request'

export async function listAlerts() {
  return request('maintenanceschedule/v1/list-alerts', {
    method: 'GET',
  })
}

export async function disableAlert(ManutencaoProgramacaoID) {
  return request('maintenanceschedule/v1/disable-alert', {
    method: 'POST',
    params: { ManutencaoProgramacaoID },
  })
}

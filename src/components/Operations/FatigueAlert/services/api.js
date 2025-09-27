import request from '@/utils/request'

const PREFIX = 'operation/v1/fatigue-alerts'

export async function listAlerts(SetorID) {
  return request(PREFIX + '/list-alerts', {
    method: 'GET',
    params: { SetorID: SetorID || -10 },
  })
}

export async function disableAlert(FadigaAlertaID) {
  return request(PREFIX + '/disable-alert', {
    method: 'POST',
    params: { FadigaAlertaID },
  })
}

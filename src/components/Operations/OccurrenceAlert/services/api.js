import request from '@/utils/request'

const PREFIX = 'operation/v1/occurrence-alerts'

export async function listAlerts(SetorID) {
  const result = request(PREFIX + '/list-alerts', {
    method: 'GET',
    params: { SetorID: SetorID || -10 },
  })
  return result
}
export async function disableAlert(OcorrenciaAlertaID, ControleHoraID) {
  return request(PREFIX + '/disable-alert', {
    method: 'POST',
    params: { OcorrenciaAlertaID, ControleHoraID },
  })
}

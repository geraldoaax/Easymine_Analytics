import request from '@/utils/request'
import { parameter2Bool } from '@/utils/utils'

const PREFIX = '/tools/external-functionality/v1'

export async function listAlerts() {
  return request(PREFIX + '/index', {
    method: 'GET',
  })
}

export async function getParameter(params) {
  return request('params/v1/id', {
    method: 'GET',
    params,
  })
}

export async function isEnabled() {
  const response = await getParameter({ ParametroID: 100 })

  return parameter2Bool(response?.Valor)

}
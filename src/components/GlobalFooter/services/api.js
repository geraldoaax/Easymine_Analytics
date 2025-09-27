// services/api.js
import requestMonitoring from '@/utils/requestMonitoring'
import { notification } from 'antd'

export async function list() {
  try {
    const response = await requestMonitoring('monitoring/docker/containers', {
      method: 'GET',
    })
    return response || []
  } catch (error) {
    notification.error({
      message: 'Erro na requisição',
      description: 'Falha ao obter dados dos containers',
    })
    return []
  }
}

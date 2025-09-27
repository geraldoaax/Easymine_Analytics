import requestReport from '@/utils/requestReport'
import { SOURCE_DATA_URL } from '../Settings/Constants'

export async function getOperationalIndexData(params) {
  return requestReport(SOURCE_DATA_URL, {
    method: 'POST',
    params: {
      ...params,
      type: 'operational-index',
    },
  })
}

export async function getEquipmentsData(params) {
  return requestReport(SOURCE_DATA_URL, {
    method: 'POST',
    params: {
      ...params,
      type: 'index',
    },
  })
}

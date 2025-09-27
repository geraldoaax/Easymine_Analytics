import requestReport from '@/utils/requestReport'
import { SOURCE_DATA_URL } from '../Settings/Constants'

export async function fetch(params) {
  console.log('fetch', params)
  return requestReport(SOURCE_DATA_URL, {
    method: 'POST',
    params,
  })
}

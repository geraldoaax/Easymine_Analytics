import requestReport from '@/utils/requestReport'
import { SOURCE_DATA_URL } from '../Settings/Constants'
import { TResponseAPI } from './types'

/**
 * @returns {Promise<TResponseAPI>}
 */
export const fetchReport = async params => {
  return await requestReport(SOURCE_DATA_URL, {
    method: 'POST',
    params,
  })
}

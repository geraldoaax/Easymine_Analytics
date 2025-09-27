import axios from 'axios'
import requestReport from '@/utils/requestReport'
import request from '@/utils/request'
import { getCookies } from '@/utils/cookies'

const apiReport = axios.create({
  baseURL: `${getCookies('apirUrlReport')}report/operation/v1`,
  timeout: 1000 * 60 * 2, //2 min
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${getCookies('token')}`,
  },
})

export async function fetchAppointments(params) {
  return requestReport('report/operation/v1/data-appointments', {
    method: 'GET',
    params,
  })
}

export async function fetchAppointmentsDetails(params) {
  return requestReport('report/operation/v1/data-appointments-details', {
    method: 'GET',
    params,
  })
}

export async function getFencesByFrontID({ FrenteID }) {
  return requestReport(
    'report/operation/v1/data-appointments-fence-by-front-id',
    {
      method: 'GET',
      params: { FrenteID },
    }
  )
}

export async function getParameter(params) {
  return request('params/v1/id', {
    method: 'GET',
    params,
  })
}

export default apiReport

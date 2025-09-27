import requestReport from '@/utils/requestReport'
import request from '@/utils/request'
import { SOURCE_DATA_URL } from '../Settings/Constants'
import { method } from 'lodash'

export async function fetch(params) {
  return requestReport(SOURCE_DATA_URL, {
    method: 'POST',
    params,
  })
}

export async function getContents() {
  return request('content', {
    method: 'GET'
  })
}

import request from '@/utils/request'

export async function fetch() {
  return request('security/area/v1/index-active')
}

export async function fetchClimateRecordLast() {
  return request('operation/v1/climate-record-last')
}

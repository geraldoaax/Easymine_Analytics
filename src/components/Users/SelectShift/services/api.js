import request from '@/utils/request'

export async function fetchShifts(params) {
  return request('shifts', {
    method: 'GET',
    params,
  })
}

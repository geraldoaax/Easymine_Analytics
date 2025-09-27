import request from '@/utils/request'

export async function fetchShifts(params) {
  return request('validity-of-shifts', {
    method: 'GET',
    params,
  })
}

import request from '@/utils/request'

export async function fetchOccurrencesType(params) {
  return request('occurrenceType', {
    method: 'GET',
    params,
  })
}

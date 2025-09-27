import request from '@/utils/request'

export async function fetchOccurrences(params) {
  return request('equipment-setor', {
    method: 'GET',
    params,
  })
}

import request from '@/utils/request'

export async function fetchSelect(params) {
  console.log('fetchSelect', params)
  return request('maintenance-checklist-conformities', {
    method: 'GET',
    params,
  })
}

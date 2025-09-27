import request from '@/utils/request'

export async function fetchTeams(params) {
  return request('team', {
    method: 'GET',
    params,
  })
}

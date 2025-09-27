import request from '@/utils/request'

export async function fetchActivities(params) {
  return request('activitiesActive', {
    method: 'GET',
    params,
  })
}

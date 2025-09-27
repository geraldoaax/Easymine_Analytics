import request from '@/utils/request'

export async function AddActivity(params) {
  return request('activity-production', {
    method: 'POST',
    params,
  })
}

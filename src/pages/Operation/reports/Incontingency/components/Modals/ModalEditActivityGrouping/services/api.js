import request from '@/utils/request'

export async function AddActivity(params) {
  return request('activity-production', {
    method: 'POST',
    params,
  })
}

export async function EditTrips(params) {
  return request('controllhour-edit', {
    method: 'POST',
    params,
  })
}

export async function ExcludeDisregardTrips(params) {
  return request('controllhour-exclude', {
    method: 'POST',
    params,
  })
}

export async function ToConsiderDisregardTrips(params) {
  return request('controllhour-consider', {
    method: 'POST',
    params,
  })
}

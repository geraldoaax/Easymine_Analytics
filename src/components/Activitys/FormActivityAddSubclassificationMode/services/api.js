import request from '@/utils/request'

export async function AddActivity(params) {
  return request('activity', {
    method: 'POST',
    params,
  })
}

export async function getCenterCostServiceIDs() {
  return request('params/v1/id', {
    method: 'GET',
    params: {
      ParametroID: 84,
    },
  })
}

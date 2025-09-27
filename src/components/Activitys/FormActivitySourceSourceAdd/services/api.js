import request from '@/utils/request'

const PREFIX = 'operation/v1/activity-source-source'

export async function AddActivity(params) {
  return request(PREFIX + '/store', {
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

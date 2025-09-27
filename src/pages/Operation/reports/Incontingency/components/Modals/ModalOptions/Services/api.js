import request from '@/utils/request'

export async function fetch(params) {
  return request('controllhour-batch-cycle-edit', {
    method: 'POST',
    params,
  })
}

export async function fetchFrontBatch(params) {
  return request('controllhour-batch-cycle-edit-front', {
    method: 'POST',
    params,
  })
}

export async function fetchDisregard(params) {
  return request('controllhour-batch-cycle-disregard', {
    method: 'POST',
    params,
  })
}

import request from '@/utils/request'

export async function fetch(params) {
  return request('planning/destiny/v1/index', {
    method: 'GET',
    params,
  })
}

export async function fetchDestinySubclassification(params) {
  return request('planning/destiny/v1/index-destiny-subclassification', {
    method: 'GET',
    params,
  })
}

export async function fetchDestinationGrouping(params) {
  return request('planning/destiny/v1/index-destiny-grouping', {
    method: 'GET',
    params,
  })
}

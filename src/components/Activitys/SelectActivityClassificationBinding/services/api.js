import request from '@/utils/request'

export async function fetch(params) {
  return request('activities-center-cost-classification', {
    method: 'GET',
    params,
  })
}

export async function fetchLinkAssociation(params) {
  return request('activities-center-cost-classification-link-association', {
    method: 'GET',
    params,
  })
}

import request from '@/utils/request'
export async function fetch(params) {
  return request('operation/v1/destinyGrouping/index', {
    method: 'GET',
    params,
  })
}

export async function fetchOnlyLink(params) {
  return request('operation/v1/destinyGrouping/index-only-link', {
    method: 'GET',
    params,
  })
}

export async function fetchOnlyLinkAssociation(params) {
  return request('operation/v1/destinyGrouping/index-only-link-association', {
    method: 'GET',
    params,
  })
}

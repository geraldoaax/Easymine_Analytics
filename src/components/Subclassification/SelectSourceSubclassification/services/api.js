import request from '@/utils/request'
export async function fetch(params) {
  return request('operation/v1/sourceGrouping/index-all-activity', {
    method: 'GET',
    params,
  })
}

export async function fetchOnlyLink(params) {
  return request('operation/v1/sourceGrouping/index-only-link', {
    method: 'GET',
    params,
  })
}

export async function fetchOnlyLinkAssociation(params) {
  console.log('saiu')
  return request('operation/v1/sourceGrouping/index-only-link-association', {
    method: 'GET',
    params,
  })
}

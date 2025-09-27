import request from '@/utils/request'

export async function fetchMaterialType(params) {
  return request('material-type', {
    method: 'GET',
    params,
  })
}

export async function fetchMaterialTypeLinkAssociation(params) {
  return request('material-type-link-association', {
    method: 'GET',
    params,
  })
}

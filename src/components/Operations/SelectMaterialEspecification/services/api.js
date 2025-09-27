import request from '@/utils/request'

export async function fetchMaterialSpecification(params) {
  return request('material-specification', {
    method: 'GET',
    params,
  })
}

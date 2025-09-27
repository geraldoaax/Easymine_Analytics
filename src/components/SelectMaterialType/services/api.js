import request from '@/utils/request'

export async function fetchMaterialType(params) {
  return request('material-type', {
    method: 'GET',
    params,
  })
}

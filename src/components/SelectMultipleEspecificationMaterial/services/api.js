import request from '@/utils/request'

export async function fetchEspecificationMaterial(params) {
  return request('material-specification', {
    method: 'GET',
    params,
  })
}

import request from '@/utils/request'

export async function fetchCheckListsTipos(params) {
  console.log('fetchCheckListsTipos -> ', params)
  return request('/checkliststype/v1/index', {
    method: 'GET',
    params,
  })
}

import request from '@/utils/request'

export async function list() {
  return request('/operation/cyclejustifications/v1/index', {
    method: 'GET',
    params: { page: 1, perPage: 100 },
  })
}

import request from '@/utils/request'

export async function fetch(params) {
  return request('operation/v1/load-equipment-source-destiny-active', {
    method: 'GET',
    params,
  })
}

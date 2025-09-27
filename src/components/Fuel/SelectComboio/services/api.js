import request from '@/utils/request'

export async function getComboios() {
  return request('equipments', {
    method: 'GET',
  })
}

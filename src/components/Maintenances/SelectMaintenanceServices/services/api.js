import request from '@/utils/request'

export async function fetchMaintenanceServices({ CategoriaID }) {
  return request('maintenance-services', {
    method: 'GET',
    params: { CategoriaID },
  })
}

import requestFuel from '@/utils/requestFuel'

export async function getMateriais(params) {
  return requestFuel('materiais-tipos', {
    method: 'GET',
    params,
  })
}

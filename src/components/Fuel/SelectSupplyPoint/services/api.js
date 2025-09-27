import requestFuel from '@/utils/requestFuel'

export async function getSupplyPoints(params) {
  return requestFuel('tanques-locais', {
    method: 'GET',
    params,
  })
}

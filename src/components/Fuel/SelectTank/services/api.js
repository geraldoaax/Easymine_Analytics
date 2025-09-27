import requestFuel from '@/utils/requestFuel'

export async function getTanks(params) {
  return requestFuel('tanques', {
    method: 'GET',
    params,
  })
}

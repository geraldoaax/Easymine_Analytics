import requestFuel from '@/utils/requestFuel'

export async function getBeaks(params) {
  return requestFuel('bicos', {
    method: 'GET',
    params,
  })
}

import requestFuel from '@/utils/requestFuel'

export async function getBombs(params) {
  return requestFuel('bombas', {
    method: 'GET',
    params,
  })
}

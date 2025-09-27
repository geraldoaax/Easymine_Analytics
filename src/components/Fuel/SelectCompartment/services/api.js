import requestFuel from '@/utils/requestFuel'

export async function getUnitMeasurement(params) {
  return requestFuel('compartimentos', {
    method: 'GET',
    params,
  })
}

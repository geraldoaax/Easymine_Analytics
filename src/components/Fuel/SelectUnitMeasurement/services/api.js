import requestFuel from '@/utils/requestFuel'

export async function getUnitMeasurement(params) {
  return requestFuel('unidade-medidas', {
    method: 'GET',
    params,
  })
}

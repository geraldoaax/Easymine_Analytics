// import requestFuel from '@/utils/requestFuel'

// export async function getUnitMeasurement(params) {
//   return requestFuel('materiais', {
//     method: 'GET',
//     params,
//   })
// }
import requestFuel from '@/utils/requestFuel'

export async function getUnitMeasurement(params) {
  return requestFuel('materiais', {
    method: 'GET',
    params,
  })
}

import requestFuel from '@/utils/requestFuel'

export async function getEquipmentType(params) {
  return requestFuel('equipamento-tipos', {
    method: 'GET',
    params,
  })
}

import requestFuel from '@/utils/requestFuel'

export async function getEquipmentsByLocal(params, local) {
  return requestFuel('equipamentos/local/' + local, {
    method: 'GET',
    params,
  })
}

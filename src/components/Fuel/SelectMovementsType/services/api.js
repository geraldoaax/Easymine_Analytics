import requestFuel from '@/utils/requestFuel'

export async function getMovementsType(params) {
  return requestFuel('movimentacoes-tipos', {
    method: 'GET',
    params,
  })
}

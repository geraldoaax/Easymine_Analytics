import requestFuel from '@/utils/requestFuel'

export async function getSuppliers(params) {
  return requestFuel('fornecedores', {
    method: 'GET',
    params,
  })
}

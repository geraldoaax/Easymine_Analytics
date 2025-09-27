import request from '@/utils/request'

export async function validate({
  CicloID,
  Observacao,
  CicloValidacaoStatusID,
}) {
  return request(
    '/operation/v1/cycloDetailsAnalisesValidation/update-by-cyclo-id',
    {
      method: 'PUT',
      params: {
        CicloID,
        Observacao: Observacao || '',
        CicloValidacaoStatusID,
      },
    }
  )
}

export type ActivityClassification =
  {
    CentroCustoClassificacaoID: number
    Classificacao: string
    Ativo: boolean
    Setor: string
    SetorID: number
    CentroCustoID: number
    CentroCusto: string
  }

export type ActivityClassificationListParams = {
  onlyWithMaterial: boolean
}


export type TSelectMaterialAlertItem = {
  OperacaoID: bigint
  DataInicio: Date
  TagTransporte: string
  TagCarga: string
  Origem: string
  Destino: string
  Material: string
  AceitoEmbarcado: boolean
  DataAceiteEmbarcado: Date | null
}

export type TSelectMaterialAlertResponse = {
  data: TSelectMaterialAlertItem[]
  total: number
}


export type TSelectMaterialAlertConfirmResponse = {
  "id": string,
  "message": string
}

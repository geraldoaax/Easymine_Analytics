


export type TLoadingTippingOutFenceAlertItem = {
  ControleHoraConfirmacaoLocalID: number
  Tag: string
  Local: string
  Ocorrencia: string
  OcorrenciaTipoID: number
  Carga: boolean
  Usuario: string
  DataConfirmacao: Date
}

export type TLoadingTippingOutFenceAlertResponse = {
  data: TLoadingTippingOutFenceAlertItem[]
  total: number
}


export type TLoadingTippingOutFenceAlertConfirmResponse = {
  "id": string,
  "message": string
}


export type TOmissionAlertItem = {
  Id: bigint
  Cor: string
  DataHoraInicio: Date
  OcorrenciaAlertaID: number
  Tag: string
  Descricao: string
  Operador: string
  Usuario: string
  LigadoParado: boolean
  SemAtividadeMovimento: boolean
}

export type TOmissionResponse = {
  data: TOmissionAlertItem[]
  total: number
}


export type TOmissionAlertConfirmResponse = {
  "id": string,
  "message": string
}

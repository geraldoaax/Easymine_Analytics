export type TInfractionAlertItem = {
  ID: string
  Data: Date
  Operador: string
  Equipamento: string
  Ocorrencia: string
  Velocidade: number
  Duracao: string
}

export type TInfractionAlertResponse = {
  data: TInfractionAlertItem[]
  total: number
}


export type TInfractionAlertConfirmResponse = {
  "id": string,
  "message": string
}

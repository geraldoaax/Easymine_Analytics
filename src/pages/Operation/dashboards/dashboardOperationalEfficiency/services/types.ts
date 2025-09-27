export type TMachineInfo = {
  EquipamentoCargaID: number
  EquipamentoCarga: string
  Origem: string
  MassaTransportada: number
  MassaPlanejada: number
  TempoMedioCiclo: number
  VelocidadeMediaVazio: number
  VelocidadeMediaCheio: number
  TempoCarregamento: number
  CiclosPorHora: number
  Ociosidade: number
  MotivosPerdas: TReason[]
  MotivosAtrasoOperacional: TReason[]
}

export type TReason = {
  OcorrenciaTipoID: number
  Descricao: string
  Percentual: number
  TempoMinutos: number
}

export type TResponseAPI = {
  machineInfo: TMachineInfo[]
  lossReasons: TReason[]
  delayReasons: TReason[]
}

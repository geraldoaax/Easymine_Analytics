
export type ProgrammingType = {
  ProgramacaoID: number
  DataInicial: string
  DataFinal: string
  Trem: string
  Status: string
  TotalVagoes: number
  Areas: AreaType[]
}

export type AreaType = {
  AreaID: number
  Area: string
  Activity: ActivityType[]
}

export type ActivityType = {
  TipoMaterial: string
  TipoMaterialID: number
  Cliente: string
  Origem: string
  OrigemID: number
}



export type MachineDestinationDestinatedType = {
  Equipamento: string,
  EquipamentoID: number,
  AreaID: number,
  Area: string,
  FrenteID: number | null,
  Frente: string | null,
  OrigemID: number,
  Origem: string,
  ProgramacaoID: number,
  Programacao: string
}


export type MachineDestinationAvailableType = {
  Equipamento: string,
  EquipamentoID: number,
  AreaID: null,
  Area: null,
  FrenteID: number | null,
  Frente: string | null
  OrigemID: null,
  Origem: null,
  ProgramacaoID: null,
  Programacao: null
}



export type MachineDestinationResultType = {
  destinatedMachines: MachineDestinationDestinatedType[],
  availableMachines: MachineDestinationAvailableType[]
}


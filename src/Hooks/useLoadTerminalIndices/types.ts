export type LoadTerminalIndice = {
  ProgramacaoID: Number,
  Vagao: String,
  VagaoID: Number,
  Conchadas: Number,
  EquipamentoCargaID: Number,
  EquipamentoCarga: String,
  Peso: Number,
  DataHoraFim: Date,
  RangeMin: Number,
  RangeMax: Number,
  TU: Number,
  TB: Number,
}

export type LoadTerminalIndices = LoadTerminalIndice[]
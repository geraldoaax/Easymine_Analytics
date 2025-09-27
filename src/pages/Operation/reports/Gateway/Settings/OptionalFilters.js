export const optionalFiltersSettings = [
  {
    name: 'EquipamentoID',
    initial: -1,
    titleId: 'field.equipment',
    filter: (value, item) => value === -1 || item.EquipamentoID === value,
    map: ({ EquipamentoID: value, Equipamento: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'EquipamentoTipoID',
    initial: -1,
    titleId: 'field.equipmentType',
    filter: (value, item) => value === -1 || item.EquipamentoTipoID === value,
    map: ({ EquipamentoTipoID: value, EquipamentoTipo: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'OcorrenciaID',
    initial: -1,
    titleId: 'field.occurrence',
    filter: (value, item) => value === -1 || item.OcorrenciaID === value,
    map: ({ OcorrenciaID: value, Ocorrencia: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'FrenteID',
    initial: -1,
    titleId: 'field.activity',
    filter: (value, item) => value === -1 || item.FrenteID === value,
    map: ({ FrenteID: value, Frente: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'OperadorID',
    initial: -1,
    titleId: 'field.operator',
    filter: (value, item) => value === -1 || item.OperadorID === value,
    map: ({ OperadorID: value, Operador: label }) => ({
      value,
      label,
    }),
  },
]

export const optionalFiltersVisible = optionalFiltersSettings.length > 0

export const optionalFiltersSettings = [
  {
    name: 'Rastreamento',
    initial: -1,
    titleId: 'speedAnomalys.title.tracker',
    filter: (value, item) => value === -1 || item.Rastreamento === value,
    map: ({ Rastreamento: value, Rastreamento: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'Turno',
    initial: -1,
    titleId: 'speedAnomalys.title.shift',
    filter: (value, item) => value === -1 || item.Turno === value,
    map: ({ Turno: value, Turno: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'Area',
    initial: -1,
    titleId: 'speedAnomalys.title.climateArea',
    filter: (value, item) => value === -1 || item.Area === value,
    map: ({ Area: value, Area: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'Equipamento',
    initial: -1,
    titleId: 'speedAnomalys.title.equipment',
    filter: (value, item) => value === -1 || item.Equipamento === value,
    map: ({ Equipamento: value, Equipamento: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'EquipamentoModelo',
    initial: -1,
    titleId: 'speedAnomalys.title.modelEquipment',
    filter: (value, item) => value === -1 || item.EquipamentoModelo === value,
    map: ({ EquipamentoModelo: value, EquipamentoModelo: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'EquipamentoTipo',
    initial: -1,
    titleId: 'speedAnomalys.title.typeEquipment',
    filter: (value, item) => value === -1 || item.EquipamentoTipo === value,
    map: ({ EquipamentoTipo: value, EquipamentoTipo: label }) => ({
      value,
      label,
    }),
  },
]

export const optionalFiltersVisible = optionalFiltersSettings.length > 0

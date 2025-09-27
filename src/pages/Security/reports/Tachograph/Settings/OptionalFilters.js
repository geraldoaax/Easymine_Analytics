export const optionalFiltersSettings = [
  {
    name: 'Turno',
    initial: -1,
    titleId: 'shift.title',
    filter: (value, item) => value === -1 || item.Turno === value,
    map: ({ Turno: value, Turno: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'EquipamentoTipoRastreamento',
    initial: -1,
    titleId: 'equipment.title.equipmentsTrackerType',
    filter: (value, item) => value === -1 || item.EquipamentoTipoRastreamento === value,
    map: ({ EquipamentoTipoRastreamento: value, EquipamentoTipoRastreamento: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'EquipamentoModelo',
    initial: -1,
    titleId: 'equipment.title.equipmentsModel',
    filter: (value, item) => value === -1 || item.EquipamentoModelo === value,
    map: ({ EquipamentoModelo: value, EquipamentoModelo: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'EquipamentoTipo',
    initial: -1,
    titleId: 'equipment.title.equipmentsType',
    filter: (value, item) => value === -1 || item.EquipamentoTipo === value,
    map: ({ EquipamentoTipo: value, EquipamentoTipo: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'EquipamentoClassificacao',
    initial: -1,
    titleId: 'equipment.title.equipmentClassification',
    filter: (value, item) => value === -1 || item.EquipamentoClassificacao === value,
    map: ({ EquipamentoClassificacao: value, EquipamentoClassificacao: label }) => ({
      value,
      label,
    }),
  },
]

export const optionalFiltersVisible = optionalFiltersSettings.length > 0

export const optionalFiltersSettings = [
  {
    name: 'Frente',
    initial: -1,
    titleId: 'field.activity',
    filter: (value, item) => value === -1 || item.Frente === value,
    map: ({ Frente: value, Frente: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'EquipamentoClassificacao',
    initial: -1,
    titleId: 'equipment.title.equipmentClassification',
    filter: (value, item) =>
      value === -1 || item.EquipamentoClassificacao === value,
    map: ({ EquipamentoClassificacao }) => ({
      value: EquipamentoClassificacao,
      label: EquipamentoClassificacao,
    }),
  },
  {
    name: 'Turno',
    initial: -1,
    titleId: 'field.shift',
    filter: (value, item) => value === -1 || item.Turno === value,
    map: ({ Turno: value, Turno: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'EquipamentoModelo',
    initial: -1,
    titleId: 'field.equipmentModel',
    filter: (value, item) =>
      value === -1 || item.EquipamentoModeloDescricao === value,
    map: ({ EquipamentoModeloDescricao }) => ({
      value: EquipamentoModeloDescricao,
      label: EquipamentoModeloDescricao,
    }),
  },
  {
    name: 'Operador',
    initial: -1,
    titleId: 'field.operator',
    filter: (value, item) => value === -1 || item.Operador === value,
    map: ({ Operador: value, Operador: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'Turma',
    initial: -1,
    titleId: 'field.team',
    filter: (value, item) => value === -1 || item.Turma === value,
    map: ({ Turma: value, Turma: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'EquipamentoTipo',
    initial: -1,
    titleId: 'field.equipmentType',
    filter: (value, item) =>
      value === -1 || item.EquipamentoTipoDescricao === value,
    map: ({ EquipamentoTipoDescricao }) => ({
      value: EquipamentoTipoDescricao,
      label: EquipamentoTipoDescricao,
    }),
  },
  {
    name: 'Equipamento',
    initial: -1,
    titleId: 'field.equipment',
    filter: (value, item) => value === -1 || item.Tag === value,
    map: ({ Tag }) => ({
      value: Tag,
      label: Tag,
    }),
  },
]

export const optionalFiltersVisible = optionalFiltersSettings.length > 0

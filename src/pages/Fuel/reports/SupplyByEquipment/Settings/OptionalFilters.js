export const optionalFiltersSettings = [
  {
    name: 'EquipamentoTipoDescricao',
    initial: -1,
    titleId: 'supplyByEquipment.title.typeEquipment',
    filter: (value, item) => value === -1 || item.EquipamentoTipoDescricao === value,
    map: ({ EquipamentoTipoDescricao: value, EquipamentoTipoDescricao: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'Tag',
    initial: -1,
    titleId: 'supplyByEquipment.title.tag',
    filter: (value, item) => value === -1 || item.Tag === value,
    map: ({ Tag: value, Tag: label }) => ({
      value,
      label,
    }),
  },
]

export const optionalFiltersVisible = optionalFiltersSettings.length > 0

export const optionalFiltersSettings = [
  {
    name: 'TanqueLocalDescricao',
    initial: -1,
    titleId: 'field.supply.point',
    filter: (value, item) => value === -1 || item.TanqueLocalDescricao === value,
    map: ({ TanqueLocalDescricao: value, TanqueLocalDescricao: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'MaterialTipoDescricao',
    initial: -1,
    titleId: 'field.material.type',
    filter: (value, item) => value === -1 || item.MaterialTipoDescricao === value,
    map: ({ MaterialTipoDescricao: value, MaterialTipoDescricao: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'MaterialDescricao',
    initial: -1,
    titleId: 'field.material',
    filter: (value, item) => value === -1 || item.MaterialDescricao === value,
    map: ({ MaterialDescricao: value, MaterialDescricao: label }) => ({
      value,
      label,
    }),
  },

  
]

export const optionalFiltersVisible = optionalFiltersSettings.length > 0

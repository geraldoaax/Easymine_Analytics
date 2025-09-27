export const optionalFiltersSettings = [
  {
    name: 'TipodeMaterial',
    initial: -1,
    titleId: 'field.material.type',
    filter: (value, item) => value === -1 || item.TipodeMaterial === value,
    map: ({ TipodeMaterial: value, TipodeMaterial: label }) => ({
      value,
      label,
    }),
  },
  
]

export const optionalFiltersVisible = optionalFiltersSettings.length > 0

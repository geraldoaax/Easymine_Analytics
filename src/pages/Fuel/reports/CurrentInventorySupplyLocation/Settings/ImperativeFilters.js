export const imperativeFiltersSettings = [
 {
    name: 'TanqueLocalID',
    initial: -1,
    titleId: 'field.supply.point',
    filter: (value, item) => value === -1 || item.tanqueLocal === value,
  },
]

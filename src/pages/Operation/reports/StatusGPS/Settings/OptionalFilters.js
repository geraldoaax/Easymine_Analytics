function defaultFilterMultiSelect(value, item, field) {
  return Array.isArray(value)
    ? value.includes(-1) || value.includes(item[field])
    : value === -1 || item[field] === value
}

export const optionalFiltersSettings = [
  {
    name: 'Tag',
    initial: [-1],
    titleId: 'field.tag',
    filter: (value, item) => defaultFilterMultiSelect(value, item, 'Tag'),
    map: ({ Tag: value, Tag: label }) => ({
      value,
      label,
    }),
  },
]

export const optionalFiltersVisible = optionalFiltersSettings.length > 0

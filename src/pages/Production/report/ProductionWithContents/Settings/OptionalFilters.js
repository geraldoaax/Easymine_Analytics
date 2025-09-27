export const optionalFiltersSettings = [
  {
    name: 'Origem',
    initial: -1,
    titleId: 'activity.label.source',
    filter: (value, item) => value === -1 || item.Origem === value,
    map: ({ Origem: value, Origem: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'Destino',
    initial: -1,
    titleId: 'activity.label.destiny',
    filter: (value, item) => value === -1 || item.Destino === value,
    map: ({ Destino: value, Destino: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'PlanoFogo',
    initial: -1,
    titleId: 'field.fire.plan',
    filter: (value, item) => value === -1 || item.Fogo === value,
    map: ({ Fogo: value, Fogo: label }) => ({
      value,
      label: label === '' ? '-' : label,
    }),
  },
  {
    name: 'TipoAtividade',
    initial: -1,
    titleId: 'field.typeActivity',
    filter: (value, item) => value === -1 || item["Tipo de atividade"] === value,
    map: ({ "Tipo de atividade": value, "Tipo de atividade": label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'Material',
    initial: -1,
    titleId: 'field.material',
    filter: (value, item) => value === -1 || item.Material === value,
    map: ({ Material: value, Material: label }) => ({
      value,
      label,
    }),
  },
]

export const optionalFiltersVisible = optionalFiltersSettings.length > 0

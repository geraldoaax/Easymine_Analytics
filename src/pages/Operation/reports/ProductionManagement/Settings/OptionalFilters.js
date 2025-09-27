import { getTodayFinalDate } from '@/utils/Dates'

function defaultFilter(value, item, field) {
  return Array.isArray(value)
    ? value.includes(-1) || value.includes(item[field])
    : value === -1 || item[field] === value
}

export const optionalFiltersSettings = [
  {
    name: 'EspecMaterial',
    initial: -1,
    titleId: 'field.materialSpecification',
    filter: (value, item) => defaultFilter(value, item, 'EspecMaterial'),
    map: ({ EspecMaterial: value, EspecMaterial: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'Origem',
    initial: -1,
    titleId: 'activity.label.source',
    filter: (value, item) => defaultFilter(value, item, 'Origem'),
    map: ({ Origem: value, Origem: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'Destino',
    initial: -1,
    titleId: 'activity.label.destiny',
    filter: (value, item) => defaultFilter(value, item, 'Destino'),
    map: ({ Destino: value, Destino: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'Periodo',
    initial: -1,
    titleId: 'field.period',
    filter: (value, item) => defaultFilter(value, item, 'Periodo'),
    map: ({ Periodo: value, Periodo: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'Turno',
    initial: -1,
    titleId: 'field.shift',
    filter: (value, item) => defaultFilter(value, item, 'Turno'),
    map: ({ Turno: value, Turno: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'Turma',
    initial: -1,
    titleId: 'field.team',
    filter: (value, item) => defaultFilter(value, item, 'Turma'),
    map: ({ Turma: value, Turma: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'CentroCustoClassificacao',
    initial: -1,
    titleId: 'field.center.cost.classification',
    filter: (value, item) =>
      defaultFilter(value, item, 'CentroCustoClassificacao'),
    map: ({ CentroCusto: value, CentroCusto: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'EquipamentoProprietario',
    initial: -1,
    titleId: 'field.owner',
    filter: (value, item) =>
      defaultFilter(value, item, 'EquipamentoProprietario'),
    map: ({
      EquipamentoProprietario: value,
      EquipamentoProprietario: label,
    }) => ({
      value,
      label,
    }),
  },
  {
    name: 'TipoAtividade',
    initial: -1,
    titleId: 'field.typeActivity',
    filter: (value, item) => defaultFilter(value, item, 'TipoAtividade'),
    map: ({ TipoAtividade: value, TipoAtividade: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'EquipamentoModelo',
    initial: -1,
    titleId: 'field.equipmentModel',
    filter: (value, item) => defaultFilter(value, item, 'EquipamentoModelo'),
    map: ({ EquipamentoModelo: value, EquipamentoModelo: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'Tag',
    initial: -1,
    titleId: 'field.tag',
    filter: (value, item) => defaultFilter(value, item, 'Tag'),
    map: ({ Tag: value, Tag: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'Material',
    initial: -1,
    titleId: 'field.material',
    filter: (value, item) => defaultFilter(value, item, 'TipoMaterial'),
    map: ({ TipoMaterial: value, TipoMaterial: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'DmtCheio',
    initial: { min: 0, max: 1000000 },
    titleId: 'field.distance.full',
    filter: (value, item) => {
      const { min, max } = value
      const distance = item.DmtCheio

      return distance >= min && distance <= max
    },
    map: ({ DmtCheio: value }) => value,
  },
]

export const optionalFiltersVisible = optionalFiltersSettings.length > 0

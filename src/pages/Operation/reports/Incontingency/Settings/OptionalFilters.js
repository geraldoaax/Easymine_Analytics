import { formatYesNo } from '@/utils/report/tableUtils'

export const optionalFiltersSettings = [
  {
    name: 'viagem_incontinente',
    initial: -1,
    titleId: 'field.incontinence',
    filter: (value, item) =>
      value === -1 || item.viagem_incontinente_boolean === value,
    map: ({ viagem_incontinente_boolean: value }) => ({
      value,
      label: formatYesNo(value),
    }),
  },
  {
    name: 'DistanciaContigenciada',
    initial: -1,
    titleId: 'field.incontinence.dmt.contigency',
    filter: (value, item) =>
      value === -1 || item.DistanciaContigenciada_boolean === value,
    map: ({ DistanciaContigenciada_boolean: value }) => ({
      value,
      label: formatYesNo(value),
    }),
  },
  {
    name: 'DistanciaCheioMetros',
    initial: { min: 0, max: 1000000 },
    titleId: 'field.distance.full',
    filter: (value, item) => {
      const { min, max } = value
      const distance = item.DistanciaCheioMetros

      return distance >= min && distance <= max
    },
    map: ({ DistanciaCheioMetros: value }) => value,
  },
  {
    name: 'EquipamentoID',
    initial: -1,
    titleId: 'field.equipment',
    filter: (value, item) => value === -1 || item.EquipamentoID === value,
    map: ({ EquipamentoID: value, Tag: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'OperadorID',
    initial: -1,
    titleId: 'field.operator',
    filter: (value, item) => value === -1 || item.OperadorID === value,
    map: ({ OperadorID: value, Operador: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'TurnoID',
    initial: -1,
    titleId: 'field.shift',
    filter: (value, item) => value === -1 || item.TurnoID === value,
    map: ({ TurnoID: value, Turno: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'EquipamentoCargaID',
    initial: -1,
    titleId: 'field.equipment.load',
    filter: (value, item) => value === -1 || item.EquipamentoCargaID === value,
    map: ({ EquipamentoCargaID: value, TagCarga: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'MaterialID',
    initial: -1,
    titleId: 'field.material',
    filter: (value, item) => value === -1 || item.MaterialID === value,
    map: ({ MaterialID: value, Material: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'OrigemID',
    initial: -1,
    titleId: 'field.origin',
    filter: (value, item) => value === -1 || item.FrenteLocalOrigemID === value,
    map: ({ FrenteLocalOrigemID: value, Origem: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'DestinoID',
    initial: -1,
    titleId: 'field.destiny',
    filter: (value, item) =>
      value === -1 || item.FrenteLocalDestinoID === value,
    map: ({ FrenteLocalDestinoID: value, Destino: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'CentroCustoClassificacaoID',
    initial: -1,
    titleId: 'field.center.cost',
    filter: (value, item) =>
      value === -1 || item.CentroCustoClassificacaoID === value,
    map: ({
      CentroCustoClassificacaoID: value,
      CentroCustoClassificacao: label,
    }) => ({
      value,
      label,
    }),
  },
]

export const optionalFiltersVisible = optionalFiltersSettings.length > 0

import { getTodayFinalDate, getTodayInitialDate } from '@/utils/Dates'

export const imperativeFiltersSettings = [
  {
    name: 'dateStart',
    initial: () => getTodayInitialDate(),
    titleId: 'date.start',
    useAsStartDate: true,
  },
  {
    name: 'dateEnd',
    initial: () => getTodayFinalDate(),
    titleId: 'date.end',
    useAsEndDate: true,
  },
  {
    name: 'SetorID',
    initial: -1,
    titleId: 'operationalIndexes.title.sector',
    filter: (value, item) => value === -1 || item.SetorID === value,
  },
  {
    name: 'MaterialID',
    initial: -1,
    titleId: 'field.material',
    filter: (value, item) => value === -1 || item.MaterialID === value,
  },
  {
    name: 'CentroCustoClassificacaoID',
    initial: -1,
    titleId: 'field.center.cost.classification',
    filter: (value, item) =>
      value === -1 || item.CentroCustoClassificacaoID === value,
  },
]

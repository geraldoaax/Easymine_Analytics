import { getTodayFinalDate, getTodayInitialDate } from '@/utils/Dates'

export const imperativeFiltersSettings = [
  {
    name: 'DT1',
    initial: () => getTodayInitialDate(),
    titleId: 'date.start',
    useAsStartDate: true,
  },
  {
    name: 'DT2',
    initial: () => getTodayFinalDate(),
    titleId: 'date.end',
    useAsEndDate: true,
  },
  {
    name: 'CLASSIFICACAO',
    initial: -1,
    titleId: 'equipment.title.equipmentClassification',
  },
  {
    name: 'SETORID',
    initial: -1,
    titleId: 'sector.title',
  },
  {
    name: 'equipamentoModeloID',
    initial: -1,
    titleId: 'equipment.fleet',
  },
  {
    name: 'equipamentoID',
    initial: -1,
    titleId: 'field.tag',
  },
  {
    name: 'turnoID',
    initial: -1,
    titleId: 'field.shift',
  },
  {
    name: 'turmaID',
    initial: -1,
    titleId: 'field.team',
  },
]

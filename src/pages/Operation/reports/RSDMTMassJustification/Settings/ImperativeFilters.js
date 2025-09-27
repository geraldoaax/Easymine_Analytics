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
    name: 'equipamentoSetorID',
    initial: -1,
    titleId: 'field.Sector',
  },
  {
    name: 'equipamentoID',
    initial: -1,
    titleId: 'field.tag',
  },
]

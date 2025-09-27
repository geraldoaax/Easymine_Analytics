import { getTodayInitialDate } from '@/utils/Dates'

export const imperativeFiltersSettings = [
  {
    name: 'dateStart',
    initial: null,
    titleId: 'date.start',
    useAsStartDate: true,
  },
  {
    name: 'dateEnd',
    initial: null,
    titleId: 'date.end',
    useAsEndDate: true,
  },

  {
    name: 'date',
    initial: () => getTodayInitialDate(),
    titleId: 'field.date',
  },
  {
    name: 'turn',
    initial: null,
    titleId: 'turn.title',
  },
]

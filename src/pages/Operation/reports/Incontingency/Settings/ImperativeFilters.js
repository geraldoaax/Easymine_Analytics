import { getTodayInitialDate, getTodayFinalDate } from '@/utils/Dates'
import moment from 'moment'

export const imperativeFiltersSettings = [
  {
    name: 'dateStart',
    initial: getTodayInitialDate(),
    titleId: 'date.start',
    useAsStartDate: true,
  },
  {
    name: 'dateEnd',
    initial: getTodayFinalDate(),
    titleId: 'date.end',
    useAsEndDate: true,
  },
  {
    name: 'sectorId',
    //initial: ,
    titleId: 'sector.id',
  },
  {
    name: 'disregard',
    titleId: 'disregard.see',
    initial: false,
    filter: (value, item) => value === -1 || item.disregard === value,
  },
  {
    name: 'updated',
    titleId: 'updated.see',
    initial: false,
    filter: (value, item) => item.DataAlteracaoControleCiclo !== '',
  },
]

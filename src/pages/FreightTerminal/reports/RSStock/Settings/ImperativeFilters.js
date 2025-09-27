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
    name: 'reportTypeMode',
    initial: 'Area',
    titleId: 'report.type.mode',
  },
  {
    name: 'AreaID',
    initial: -1,
    titleId: 'field.area',
  },
  {
    name: 'OrigemID',
    initial: -1,
    titleId: 'field.origin',
  },
  {
    name: 'MaterialID',
    initial: -1,
    titleId: 'field.material',
  },
  {
    name: 'ClienteID',
    initial: -1,
    titleId: 'field.client',
  },
]

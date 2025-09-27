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
    initial: -10,
    titleId: 'equipment.title.sector',
    filter: (value, item) => value === -1 || item.SetorID === value,
    // map: ({ SetorID: value, Setor: label }) => ({
    //   value,
    //   label,
    // }),
  },
  {
    name: 'lastHourMeter',
    initial: false,
    titleId: 'field.lastHourMeter',
  },
  {
    name: 'trackingType',
    initial: 4,
    titleId: 'field.trackingType',
  },
]

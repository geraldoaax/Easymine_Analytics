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
    name: 'CENTRODECUSTOID',
    initial: -1,
    titleId: 'costCenter-classification.open.modal',
  },
  {
    name: 'tipoMaterialID',
    initial: -1,
    titleId: 'flow.placeholder.typematerial',
  },
  {
    name: 'PROPRIETARIOID',
    initial: -11,
    titleId: 'field.owner',
  },
  {
    name: 'SETORID',
    initial: -1,
    titleId: 'field.Sector',
  }
]

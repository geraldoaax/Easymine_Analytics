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
    name: 'maintenanceType',
    initial: false,
    titleId: 'maintenanceDetails.maintenanceType',
  },
  {
    name: 'equipmentClassificationID',
    initial: -1,
    titleId: 'maintenanceDetails.equipmentClassificationID',
  },
]

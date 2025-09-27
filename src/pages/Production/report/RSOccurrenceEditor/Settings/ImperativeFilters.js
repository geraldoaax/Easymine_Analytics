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
    name: 'classificationId',
    initial: -1,
    titleId: 'equipment.form.classification',
  },
  {
    name: 'equipmentId',
    initial: -1,
    titleId: 'field.tag',
  },
  {
    name: 'userId',
    initial: -1,
    titleId: 'field.user.updated',
  },
  {
    name: 'action',
    initial: '',
    titleId: 'field.change.type',
  },
]

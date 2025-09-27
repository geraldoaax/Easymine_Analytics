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
    titleId: 'operationalIndexes.title.sector',
    filter: (value, item) => value === -1 || item.SetorID === value,
  },
  {
    name: 'equipmentClassificationID',
    initial: -1,
    titleId: 'operationalIndexes.title.equipmentClassificationID',
    filter: (value, item) =>
      value === -1 || item.equipmentClassificationID === value,
  },

  {
    name: 'equipmentTag',
    initial: -1,
    titleId: 'equipment.title.equipments',
    filter: (value, item) => value === -1 || item.EquipamentoID === value,
  },
]

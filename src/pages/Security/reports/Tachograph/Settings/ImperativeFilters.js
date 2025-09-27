import { getTodayWithTimeOffset } from '@/utils/Dates'

export const imperativeFiltersSettings = [
  {
    name: 'dateStart',
    initial: () => getTodayWithTimeOffset(0, 0, 15, 0),
    titleId: 'date.start',
    useAsStartDate: true,
  },
  {
    name: 'dateEnd',
    initial: () => getTodayWithTimeOffset(0, 0, 0, 0),
    titleId: 'date.end',
    useAsEndDate: true,
  },
  {
    name: 'sectorId',
    initial: -10,
    titleId: 'equipment.title.sector',
    filter: (value, item) => value === -1 || item.sectorId === value,
  },
  {
    name: 'equipmentId',
    initial: -1,
    titleId: 'equipment.title.equipment',
    filter: (value, item) => value === -1 || item.equipmentId === value,
  },
]

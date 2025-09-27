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
    name: 'equipamentoTipo',
    initial: -1,
    titleId: 'field.equipmentType',
    filter: (value, item) => value === -1 || item.EquipamentoTipoID === value,
  },
  {
    name: 'equipamento',
    initial: -1,
    titleId: 'field.equipment',
    filter: (value, item) => value === -1 || item.EquipamentoID === value,
  },
]

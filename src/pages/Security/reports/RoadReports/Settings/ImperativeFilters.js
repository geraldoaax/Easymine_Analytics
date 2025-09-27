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
    name: 'equipamentoId',
    initial: -1,
    titleId: 'field.equipment',
    filter: (value, item) => value === -1 || item.EquipamentoID === value,
  },
  {
    name: 'operadorId',
    initial: -1,
    titleId: 'field.operator',
    filter: (value, item) => value === -1 || item.UsuarioID === value,
  },
]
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
    name: 'SETORID',
    initial: -1,
    titleId: 'field.Sector',
  },
  {
    name: 'equipamentoClassificacaoID',
    initial: -1,
    titleId: 'equipment.title.equipmentsClassification',
  },
  {
    name: 'equipamentoTipoID',
    initial: -1,
    titleId: 'field.equipmentType',
  },
  {
    name: 'equipamentoID',
    initial: -1,
    titleId: 'field.equipment',
  },
  {
    name: 'turnoID',
    initial: -1,
    titleId: 'field.shift',
  },
  {
    name: 'turmaID',
    initial: -1,
    titleId: 'field.team',
  },
]

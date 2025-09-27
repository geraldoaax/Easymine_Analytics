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
    name: 'EquipamentoID',
    initial: -1,
    titleId: 'field.tag',
  },
  {
    name: 'setorID',
    initial: -1,
    titleId: 'field.Sector',
  },
  {
    name: 'equipamentoClassificacaoID',
    initial: -1,
    titleId: 'equipment.form.classification',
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
  {
    name: 'frotaTransporteID',
    initial: -1,
    titleId: 'field.transportFleet',
  },
  {
    name: 'operadorID',
    initial: -1,
    titleId: 'field.operator',
  }
]

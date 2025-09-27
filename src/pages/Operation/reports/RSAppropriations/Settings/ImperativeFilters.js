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
    name: 'TypeID',
    initial: 'PRD',
    titleId: 'operationalIndexes.title.type',
  },
  {
    name: 'SetorID',
    initial: -1,
    titleId: 'operationalIndexes.title.sector',
  },
  {
    name: 'equipmentClassificationID',
    initial: -1,
    titleId: 'operationalIndexes.title.equipmentClassificationID',
  },
  {
    name: 'proprietarioID',
    initial: -11,
    titleId: 'field.owner',
  },
  {
    name: 'frotaTransporteID',
    initial: -1,
    titleId: 'field.transportFleet',
  },
  {
    name: 'equipamentoID',
    initial: -1,
    titleId: 'field.tag',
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
    name: 'operadorID',
    initial: -1,
    titleId: 'field.operator',
  },
]

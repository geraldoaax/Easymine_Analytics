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
    name: 'setorID',
    initial: -1,
    titleId: 'field.Sector',
  },
  {
    name: 'equipamentoClassificacaoID',
    initial: -1,
    titleId: 'equipment.title.equipmentsClassification',
  },
  {
    name: 'proprietarioID',
    initial: -11,
    titleId: 'field.owner',
  },
  {
    name: 'equipamentoModeloID',
    initial: -1,
    titleId: 'field.transportFleet',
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
    name: 'detalhada',
    initial: -1,
    titleId: 'field.maintenanceDetails.detailed',
  },
]

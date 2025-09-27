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
    initial: 'AG',
    titleId: 'operationalIndexes.title.type',
    filter: (value, item) => value === -1 || item.TypeID === value,
  },
  {
    name: 'equipmentClassificationID',
    initial: [-1],
    titleId: 'operationalIndexes.title.equipmentClassificationID',
    filter: (value, item) =>
      value === -1 || item.equipmentClassificationID === value,
  },
  {
    name: 'equipamentoTipoID',
    initial: [-1],
    titleId: 'field.equipmentType',
  },
  {
    name: 'equipamentoSetorID',
    initial: [-1],
    titleId: 'field.Sector',
  },
  {
    name: 'equipamentoModeloID',
    initial: [-1],
    titleId: 'field.equipmentModel',
  },
  {
    name: 'equipamentoID',
    initial: [-1],
    titleId: 'field.tag',
  },
  {
    name: 'proprietarioID',
    initial: [-11],
    titleId: 'field.owner',
  },
  {
    name: 'turnoID',
    initial: [-1],
    titleId: 'field.shift',
  },
  {
    name: 'turmaID',
    initial: [-1],
    titleId: 'field.team',
  },
]

import { getTodayFinalDate, getTodayInitialDate } from '@/utils/Dates'
import { formatMessage } from 'umi'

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
    name: 'setorId',
    initial: -10,
    titleId: 'equipment.title.sector',
    filter: (value, item) => value === -1 || item.SetorID === value,
    // map: ({ SetorID: value, Setor: label }) => ({
    //   value,
    //   label,
    // }),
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
  {
    name: 'velocidadeMaiorQue',
    initial: '',
    titleId: formatMessage({ id: 'field.speed' }) + ' ' + formatMessage({ id: 'expressions.bigger.than' })
  },
  {
    name: 'tempoMaiorQue',
    initial: '',
    titleId: formatMessage({ id: 'field.time' }) + ' ' + formatMessage({ id: 'expressions.bigger.than' })
  },
]

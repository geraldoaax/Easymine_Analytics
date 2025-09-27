import {
  createChooseMenu,
  formatDateTime,
  formatYesNo,
  searchType,
} from '@/utils/report/tableUtils'
import moment from 'moment'
import { formatMessage } from 'umi'

export const tabColumns = [
  {
    titleId: 'field.electronicFence.fence',
    name: 'Cerca',
    type: searchType.text,
    width: 200,
    fixed: 'left',
  },
  {
    titleId: 'field.electronicFence.tag',
    name: 'Tag',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.electronicFence.startDate',
    name: 'DataInicio',
    type: searchType.date,
    width: 200,
  },
  {
    titleId: 'field.electronicFence.endDate',
    name: 'DataFim',
    type: searchType.date,
    width: 200,
  },
  {
    titleId: 'field.electronicFence.insideTheFence',
    name: 'DentroDaCerca',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.electronicFence.timeOnTheFence',
    name: 'TempoNaCerca',
    type: searchType.text,
  },
  {
    titleId: 'field.electronicFence.downtime',
    name: 'TempoParado',
    type: searchType.text,
    // split: true,
  },
  {
    titleId: 'field.electronicFence.operator',
    name: 'Operador',
    type: searchType.text,
    // split: true,
  },
]

export const tabColumnsMap = item => {
  return {
    ...item,
    DataInicio: formatDateTime(item['Data Início']),
    DataFim: formatDateTime(item['Data Fim']),
    DentroDaCerca: item['Dentro da Cerca?'],
    TempoNaCerca: item['Tempo na Cerca'],
    TempoParado: item['Tempo Parado'],
  }
}

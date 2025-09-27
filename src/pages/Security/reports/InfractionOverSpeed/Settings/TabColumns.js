import { formatDateTime, searchType } from '@/utils/report/tableUtils'
import moment from 'moment'

export const tabColumns = [
  {
    titleId: 'field.detailCycle.CicloID',
    name: 'CicloID',
    type: searchType.text,
    width: 250,
    fixed: 'left',
  },
  {
    titleId: 'field.securityArea',
    name: 'Área de Segurança',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.speed.limit',
    name: 'Velocidade máxima permitida',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.speed.max.in.period',
    name: 'Velocidade máxima atingida no período',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.date.start',
    name: 'Data Início',
    type: searchType.date,
    width: 200,
  },
  {
    titleId: 'field.date.end',
    name: 'Data Fim',
    type: searchType.date,
    width: 200,
  },
  {
    titleId: 'field.time',
    name: 'Tempo',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.tag',
    name: 'Tag',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.operator',
    name: 'Operador',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.team',
    name: 'Turma',
    type: searchType.text,
    width: 200,
  },
]

export const tabColumnsMap = item => {
  return {
    ...item,
    'Data Início': formatDateTime(
      moment(item['Data Início'], 'DD/MM/YYYY HH:mm:ss').utc(true)
    ),
    'Data Fim': formatDateTime(
      moment(item['Data Fim'], 'DD/MM/YYYY HH:mm:ss').utc(true)
    ),
  }
}

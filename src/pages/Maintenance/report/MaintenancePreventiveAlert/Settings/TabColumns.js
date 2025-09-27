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
    titleId: 'field.date.alert',
    name: 'DataAlerta',
    type: searchType.date,
    width: 200,
    fixed: 'left',
  },
  {
    titleId: 'field.equipment',
    name: 'Tag',
    type: searchType.text,
  },
  {
    titleId: 'field.service',
    name: 'Servico',
    type: searchType.text,
  },
  {
    titleId: 'field.quantity',
    name: 'Quantidade',
    type: searchType.text,
    // split: true,
  },
  {
    titleId: 'field.value',
    name: 'Valor',
    type: searchType.text,
  },
  {
    titleId: 'field.unit',
    name: 'Unidade',
    type: searchType.text,
  },
  {
    titleId: 'field.schedule',
    name: 'Programado',
    type: searchType.none,
    filters: createChooseMenu(['expressions.recused', 'expressions.scheduled']),
  },
  {
    titleId: 'field.user.updated',
    name: 'UsuarioAlteracao',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.date.updated',
    name: 'DataAlteracao',
    type: searchType.date,
    width: 200,
  },
]

export const tabColumnsMap = item => {
  const { DataAlerta, Programado, DataAlteracao } = item

  return {
    ...item,
    DataAlerta: formatDateTime(DataAlerta),
    Programado: formatYesNo(
      Programado,
      'expressions.scheduled',
      'expressions.recused'
    ).toUpperCase(),
    DataAlteracao: formatDateTime(DataAlteracao),
  }
}

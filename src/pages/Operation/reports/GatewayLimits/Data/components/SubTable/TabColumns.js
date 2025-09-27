import { searchType } from '@/utils/report/tableUtils'
import { formatMessage } from 'umi'
import { FILDS_LOCALES } from '../../../Settings/Constants'

export const tabSubTableColumns = [
  {
    titleId: 'field.equipment',
    name: 'Equipamento',
    type: searchType.none,
    width: 100,
    fixed: 'left',
  },
  {
    titleId: 'field.data.time',
    name: 'DataHoraInicio',
    type: searchType.none,
  },
  {
    titleId: 'field.type',
    name: 'Coluna',
    type: searchType.none,
  },
  {
    titleId: 'field.limit.min',
    name: 'LimiteMinimo',
    type: searchType.none,
  },
  {
    titleId: 'field.target.value',
    name: 'ValorAtingido',
    type: searchType.none,
  },
  {
    titleId: 'field.limit.max',
    name: 'LimiteMaximo',
    type: searchType.none,
  },
]

export const tabSubTableColumnsMap = item => {
  const { Coluna } = item

  return {
    ...item,
    Coluna:
      formatMessage({
        id: FILDS_LOCALES[Coluna],
      }) ?? 'N/A',
  }
}

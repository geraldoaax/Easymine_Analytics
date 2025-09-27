import {
  formatDate,
  createChooseMenu,
  searchType,
  formatDateTimeFuel,
} from '@/utils/report/tableUtils'
import { getLocale } from 'umi'
import { FilterFilled } from '@ant-design/icons'
import moment from 'moment'

export const PRIMARY_KEY = 'AbastecimentoChecagemID'

export const tabColumns = [
  {
    titleId: 'field.check.date',
    name: 'DataChecagem',
    type: searchType.date3,
    width: 250,
    sorter: (a, b) => customCompare(a.DataChecagem, b.DataChecagem),
  },
  {
    titleId: 'field.responsible.checklist',
    name: 'UsuarioCadastro',
    type: searchType.text,
    width: 200,
    sorter: (a, b) => customCompare(a.UsuarioCadastro, b.UsuarioCadastro),
  },
  {
    titleId: 'field.supply.point',
    name: 'TanqueLocal',
    type: searchType.text,
    width: 150,
    sorter: (a, b) => customCompare(a.TanqueLocal, b.TanqueLocal),
  },
  {
    titleId: 'field.tag',
    name: 'Tag',
    type: searchType.text,
    width: 150,
    sorter: (a, b) => customCompare(a.Tag, b.Tag),
  },
  {
    titleId: 'field.item.checklist',
    name: 'CheckList',
    type: searchType.text,
    width: 150,
    sorter: (a, b) => customCompare(a.CheckList, b.CheckList),
  },
  {
    titleId: 'field.situation',
    name: 'Checado',
    type: searchType.none,
    width: 150,
    filters: createChooseMenu(
      ['supplyChecklist.ok', 'supplyChecklist.nok'],
      ['OK', 'NOK']
    ),
    onFilter: (value, record) => record.Checado === value,
    filterIcon: filtered => (
      <FilterFilled style={{ color: filtered ? '#1890ff' : undefined }} />
    ),
    sorter: (a, b) => customCompare(a.Checado, b.Checado),
  },
  {
    titleId: 'field.date.register',
    name: 'DataCadastro',
    type: searchType.date,
    sorter: (a, b) => moment(a.DataCadastroDB).valueOf() - moment(b.DataCadastroDB).valueOf(),
    render: text => formatDateTimeFuel(text),
  }
]

export const tabColumnsMap = item => {
  const {
    Checado,
    DataChecagem,
    DataCadastro
  } = item
  return {
    ...item,
    DataChecagem: formatDate(DataChecagem),
    DataCadastro: formatDateTimeFuel(DataCadastro),
    DataCadastroDB: DataCadastro,
    ChecadoBoolean: Checado,
    Checado: Checado === true ? 'OK' : 'NOK',
  }
}

function customCompare(a, b) {
  return (a.toLowerCase()).localeCompare(b.toLowerCase(), getLocale(), { numeric: true })
}
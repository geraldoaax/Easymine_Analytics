import {
  createChooseMenu,
  formatDateTime,
  formatYesNo,
  searchType,
} from '@/utils/report/tableUtils'
import moment from 'moment'
import { formatMessage } from 'umi'

export const tabColumns = [
  // {
  //   titleId: 'field.EquipmentLogins.tag',
  //   name: 'TAG',
  //   type: searchType.text,
  //   width: 150,
  //   fixed: 'left',
  // },
  {
    titleId: 'field.EquipmentLogins.tagPrefix',
    name: 'TagPrefixo',
    type: searchType.text,
    width: 150,
    fixed: 'left',
  },
  {
    titleId: 'field.EquipmentLogins.tagNumber',
    name: 'TagNumero',
    type: searchType.text,
    width: 150,
    fixed: 'left',
  },
  {
    titleId: 'field.EquipmentLogins.name',
    name: 'Nome',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.EquipmentLogins.dateLogin',
    name: 'DataLogin',
    type: searchType.date,
    width: 200,
  },
  {
    titleId: 'field.EquipmentLogins.dateLogout',
    name: 'DataLogout',
    type: searchType.date,
    width: 200,
  },
  {
    titleId: 'field.EquipmentLogins.hourmeter',
    name: 'Horimetro',
    type: searchType.text,
    width: 200,
  },
]

export const tabColumnsMap = item => {
  const { DataLogin, DataLogout, EquipamentoID, TAG } = item

  return {
    ...item,
    DataLogin: formatDateTime(item['DataLogin']),
    DataLogout: formatDateTime(item['DataLogout']),
  }
}

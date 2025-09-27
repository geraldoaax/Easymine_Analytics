import { getLocale } from 'umi'
import { Tag } from 'antd'
import moment from 'moment'
import {
  formatDateTime,
  getDefaultDateTimeFormat,
  searchType,
} from '@/utils/report/tableUtils'

export const tabColumns = [
  {
    titleId: 'field.tag',
    name: 'Tag',
    type: searchType.text,
    width: 250,
    sorter: (a, b) => customCompare(a.Tag, b.Tag),
  },
  {
    titleId: 'field.data.time',
    name: 'DataHoraServidor',
    type: searchType.date3,
    width: 200,
    sorter: (a, b) => {
      const dateA = moment(a.DataHoraServidorOriginal)
      const dateB = moment(b.DataHoraServidorOriginal)
      if (dateA.isAfter(dateB)) {
        return -1
      } else if (dateA.isBefore(dateB)) {
        return 1
      }
      return 0
    },
  },
  {
    titleId: 'field.latitude',
    name: 'Latitude',
    type: searchType.text,
    width: 250,
    sorter: (a, b) => a.Latitude - b.Latitude,
    render: text =>
      text === 0 ? (
        <Tag color="red" style={{ border: 'none' }}>
          0
        </Tag>
      ) : (
        text
      ),
  },
  {
    titleId: 'field.longitude',
    name: 'Longitude',
    type: searchType.text,
    width: 250,
    sorter: (a, b) => a.Longitude - b.Longitude,
    render: text =>
      text === 0 ? (
        <Tag color="red" style={{ border: 'none' }}>
          0
        </Tag>
      ) : (
        text
      ),
  },
]

export const tabColumnsMap = item => {
  const { DataHoraServidor } = item

  return {
    ...item,
    DataHoraServidorOriginal: DataHoraServidor,
    DataHoraServidor: DataHoraServidor ? formatDateTime(DataHoraServidor) : '',
  }
}

export function customCompare(a, b) {
  return a
    .toLowerCase()
    .localeCompare(b.toLowerCase(), getLocale(), { numeric: true })
}

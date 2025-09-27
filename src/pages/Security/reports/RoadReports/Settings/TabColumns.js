import { formatDateTime, searchType } from '@/utils/report/tableUtils'
import moment from 'moment'

export const tabColumns = [
  {
    titleId: 'field.dateTime',
    name: 'dateTime',
    type: searchType.date,
    width: 200,
    fixed: 'left',
  },
  {
    titleId: 'field.operator',
    name: 'operator',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.tag',
    name: 'tag',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.description',
    name: 'description',
    type: searchType.text,
    width: 300,
  },
  {
    titleId: 'field.latitude',
    name: 'latitude',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.longitude',
    name: 'longitude',
    type: searchType.text,
    width: 150,
  },
]

export const tabColumnsMap = item => {
  return {
    ...item,
    dateTime: formatDateTime(
      moment(item.dateTime, 'DD/MM/YYYY HH:mm:ss').utc(true)
    ),
  }
}
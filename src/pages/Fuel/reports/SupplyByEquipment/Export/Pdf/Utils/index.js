import { TITLE_ID, FILENAME_ID } from '../../../Settings/Constants'
import { tabColumns } from '../../../Settings/TabColumns'
import { formatMessage } from 'umi'
import moment from 'moment'
import { imperativeFiltersSettings } from '../../../Settings/ImperativeFilters'
import {
  dateTimeFormat_pt_BR,
  dateTimeFormat_en_US,
  convertLanguageCurrentDate,
} from '@/utils/report/tableUtils'

const getFileName = () => {
  return formatMessage({ id: FILENAME_ID }) + '.pdf'
}

const getStructureKeys = (columns = []) => {
  if (!_.isArray(columns)) return []

  let structureKeys = []

  const fixed = tabColumns
    .map(column => {
      const key = _.get(column, 'name', null)
      const isFixed = _.get(column, 'fixed', null) === 'left'
      if (_.isNull(key) || !isFixed) return null
      return key
    })
    .filter(column => column)

  let row = [...fixed]

  for (let i = 0; i < tabColumns.length; i++) {
    const key = _.get(tabColumns, `[${i}].name`, null)
    const isSplit = _.get(tabColumns, `[${i}].split`, false)

    if (_.isNull(key)) continue

    if (fixed.includes(key)) continue

    if (isSplit) {
      structureKeys.push(row)
      row = [...fixed]
    }
    row.push(key)
  }

  structureKeys.push(row)

  return structureKeys
}

const formatDataInPages = (data, startDate, endDate) => {
  if (data.length === 0) return null

  if (!startDate || !endDate) {
    console.log('startDate or endDate is null ')
    return null
  }

  const reportTitle = [
    {
      text: formatMessage({ id: TITLE_ID }),
      fontSize: 20,
      bold: true,
      margin: [0, 20, 0, 45], // left, top, right, bottom
      alignment: 'center',
    },
  ]

  const subTitleColumns = [
    {
      text:
        `${formatMessage({
          id: 'report.period',
        })}` +
        `${
          formatMessage({ id: 'idioma' }) == 'en-us'
            ? moment(startDate).format(dateTimeFormat_en_US)
            : moment(startDate).format(dateTimeFormat_pt_BR)
        }` +
        ' ' +
        `${formatMessage({
          id: 'report.tothe',
        })}` +
        ' ' +
        `${
          formatMessage({ id: 'idioma' }) == 'en-us'
            ? moment(endDate).format(dateTimeFormat_en_US)
            : moment(endDate).format(dateTimeFormat_pt_BR)
        }`,
      alignment: 'left',
      fontSize: 8,
      margin: [5, 5, 5, 5], // left, top, right, bottom}]
    },
  ]

  const layoutTable = {
    hLineWidth: function(i, node) {
      return i === 0 || i === node.table.body.length ? 2 : 1
    },
    vLineWidth: function(i, node) {
      return i === 0 || i === node.table.widths.length ? 2 : 1
    },
    hLineColor: function(i, node) {
      return i === 0 || i === node.table.body.length ? 'gray' : 'gray'
    },
    vLineColor: function(i, node) {
      return i === 0 || i === node.table.widths.length ? 'gray' : 'gray'
    },
    fillColor: function(rowIndex, node, columnIndex) {
      return rowIndex % 2 === 0 ? '#CCCCCC' : null
    },
  }

  const structureKeys = getStructureKeys(tabColumns)

  const detailsList = structureKeys.map(keys => {
    const tableData = data.map(item => {
      const rows = keys.map(key => {
        return {
          text: _.get(item, key, ''),
          alignment: 'center',
          fontSize: 8,
          margin: [0, 0, 0, 0],
        }
      })

      return rows
    })

    const header = keys
      .map(key => {
        const column = tabColumns.find(column => column?.name === key)
        const titleId = _.get(column, 'titleId', null)

        if (_.isNull(titleId)) return null

        return {
          text: `${formatMessage({
            id: titleId,
          })}`,
          style: 'tableHeader',
          fontSize: 9,
          alignment: 'center',
        }
      })
      .filter(item => item)

    const widths = header.map(() => 'auto')

    const details = [
      {
        columns: subTitleColumns,
        margin: [0, 0, 0, 0],
      },
      {
        table: {
          headerRows: 1,
          widths,
          body: [header, ...tableData],
        },
        layout: layoutTable,
        margin: [0, 0, 0, 0],
      },
    ]

    return details
  })

  const footer = (currentPage, pageCount) => {
    let currentDate = convertLanguageCurrentDate()

    return [
      {
        text:
          `${formatMessage({
            id: 'report.issuedOn',
          })}` +
          ' ' +
          currentDate +
          '                           ' +
          currentPage +
          ' / ' +
          pageCount,
        alignment: 'left',
        fontSize: 9,
        margin: [10, 10, 10, 0], // left, top, right, bottom
      },
    ]
  }

  const docDefinitions = {
    pageSize: 'A4',
    pageMargins: [40, 100, 40, 40],
    pageBreak: 'before',
    alignment: 'center',
    header: [reportTitle],
    content: [...detailsList],
    pageOrientation: 'landscape',
    footer,
  }

  return docDefinitions
}

const getDates = values => {
  const settings = imperativeFiltersSettings

  const startDateKey = _.get(
    settings.find(item => item?.useAsStartDate),
    'name',
    null
  )

  const endDateKey = _.get(
    settings.find(item => item?.useAsEndDate),
    'name',
    null
  )

  if (_.isNull(startDateKey) || _.isNull(endDateKey)) return {}

  const dateStart = _.get(
    values.find(item => item.name === startDateKey),
    'value',
    null
  )
  const dateEnd = _.get(
    values.find(item => item.name === endDateKey),
    'value',
    null
  )

  return { dateStart, dateEnd }
}

export { getDates, formatDataInPages, getFileName }

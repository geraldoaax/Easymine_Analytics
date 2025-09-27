import { SearchOutlined } from '@ant-design/icons'
import { Input, Button, Space, DatePicker, Typography } from 'antd'
import moment from 'moment'
import momentTz from 'moment-timezone'
import { formatMessage, getLocale } from 'umi'
import Highlighter from 'react-highlight-words'
import { openNotificationWithIcon } from '@/utils/notifications'
import { getCookies } from '@/utils/cookies'
import { isNaNumber } from '../../mathUtils'
import {
  INFINITY_VALUE,
  InputNumber,
  parseInfinity,
} from '@/components/Input/InputNumber'

const { Text } = Typography

export const dateFormat_en_US = 'YYYY/MM/DD'
export const weekFormat_en_US = 'MM/DD'
export const monthFormat_en_US = 'YYYY/MM'
export const dateTimeFormat_en_US = 'YYYY/MM/DD HH:mm:ss'

export const dateFormat_pt_BR = 'DD/MM/YYYY'
export const weekFormat_pt_BR = 'DD/MM'
export const monthFormat_pt_BR = 'MM/YYYY'
export const dateTimeFormat_pt_BR = 'DD/MM/YYYY HH:mm:ss'

const parseNumber = valueInput => {
  if (typeof valueInput === 'number') {
    return valueInput
  }

  if (typeof valueInput === 'string') {
    return parseInfinity(valueInput.replace(',', '.')) ?? null
  }

  return null
}

export const getDefaultDateTimeFormat = () => {
  switch (getLocale()) {
    case 'en-US':
      return dateTimeFormat_en_US
    default:
      return dateTimeFormat_pt_BR
  }
}

export const getDefaultDateFormat = () => {
  switch (getLocale()) {
    case 'en-US':
      return dateFormat_en_US
    default:
      return dateFormat_pt_BR
  }
}

export const getDefaultweekFormat = () => {
  switch (getLocale()) {
    case 'en-US':
      return weekFormat_en_US
    default:
      return weekFormat_pt_BR
  }
}

export const searchType = {
  none: 0,
  text: 1,
  number: 2,
  date: 3,
  date2: 4,
  number2: 5,
  date3: 6,
}

export const InputAsText = ({
  titleID,
  selectedKeys,
  setSelectedKeys,
  confirm,
  dataIndex,
  handleSearch,
}) => {
  return (
    <Input
      autoFocus
      placeholder={`${formatMessage({
        id: 'expressions.search',
      })} ${formatMessage({ id: titleID })}`}
      value={selectedKeys[0]}
      onChange={e => {
        setSelectedKeys(e.target.value ? [e.target.value] : [])
      }}
      onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
      style={{ marginBottom: 8, display: 'block' }}
    />
  )
}

const InputAsNumber = ({
  titleID,
  selectedKeys,
  setSelectedKeys,
  confirm,
  dataIndex,
  handleSearch,
}) => {
  const min = _.get(selectedKeys, '[0].min', null)
  const max = _.get(selectedKeys, '[0].max', null)

  const minValue = min ?? ''
  const maxValue = max ?? ''

  return (
    <div>
      <div style={{ paddingBottom: 10 }}>
        <Text strong>
          {formatMessage({
            id: 'expressions.value.min',
          })}
        </Text>
        <InputNumber
          autoFocus
          showNegativeInfinity
          showPositiveInfinity
          negative
          value={minValue}
          onChange={value => {
            setSelectedKeys(
              value
                ? [{ ...selectedKeys[0], min: value }]
                : [{ ...selectedKeys[0], min: null }]
            )
          }}
          onPressEnter={() => {
            if (selectedKeys[0].min && selectedKeys[0].max) {
              handleSearch(selectedKeys, confirm, dataIndex)
            }
          }}
          style={{ marginBottom: 8, display: 'block', width: '100%' }}
        />
      </div>

      <div>
        <Text strong>
          {formatMessage({
            id: 'expressions.value.max',
          })}
        </Text>
        <InputNumber
          autoFocus
          showNegativeInfinity
          showPositiveInfinity
          negative
          value={maxValue}
          onChange={value => {
            setSelectedKeys(
              value
                ? [{ ...selectedKeys[0], max: value }]
                : [{ ...selectedKeys[0], max: null }]
            )
          }}
          onPressEnter={() => {
            if (selectedKeys[0].min && selectedKeys[0].max) {
              handleSearch(selectedKeys, confirm, dataIndex)
            }
          }}
          style={{ marginBottom: 8, display: 'block', width: '100%' }}
        />
      </div>
    </div>
  )
}

export const InputAsDate = ({
  selectedKeys,
  setSelectedKeys,
  confirm,
  dataIndex,
  handleSearch,
}) => {
  const startDate = _.get(selectedKeys, '[0].startDate', null)
  const endDate = _.get(selectedKeys, '[0].endDate', null)
  const DateTimeFormat = getDefaultDateTimeFormat()

  const startDateValue = startDate ? moment(startDate, DateTimeFormat) : ''
  const endDateValue = endDate ? moment(endDate, DateTimeFormat) : ''

  return (
    <div>
      <div style={{ paddingBottom: 10 }}>
        <Text strong>
          {formatMessage({
            id: 'date.start.placeholder',
          })}
        </Text>
        <DatePicker
          autoFocus
          value={startDateValue}
          showTime
          onChange={(e, data) => {
            setSelectedKeys(
              data
                ? [{ ...selectedKeys[0], startDate: data }]
                : [{ ...selectedKeys[0], startDate: null }]
            )
          }}
          format={DateTimeFormat}
          onPressEnter={() => {
            if (selectedKeys[0].startDate && selectedKeys[0].endDate) {
              handleSearch(selectedKeys, confirm, dataIndex)
            }
          }}
          style={{ marginBottom: 8, display: 'block' }}
        />
      </div>

      <div>
        <Text strong>
          {formatMessage({
            id: 'date.end.placeholder',
          })}
        </Text>
        <DatePicker
          autoFocus
          value={endDateValue}
          showTime
          onChange={(e, data) => {
            setSelectedKeys(
              data
                ? [{ ...selectedKeys[0], endDate: data }]
                : [{ ...selectedKeys[0], endDate: null }]
            )
          }}
          format={DateTimeFormat}
          disabledDate={(current) => {
            return (
              startDateValue &&
              current.isBefore(startDateValue, 'minute')
            )

          }}
          disabledTime={(current) => {
            if (!startDateValue || !current) return {}
            // Se estiver no mesmo dia, bloqueia horas e minutos menores
            const sameDay = current.isSame(startDateValue, 'day')
            if (!sameDay) return {}
            return {
              disabledHours: () =>
                Array.from({ length: 24 }, (_, i) => i).filter(
                  (h) => h < startDateValue.hour()
                ),
              disabledMinutes: (selectedHour) =>
                selectedHour === startDateValue.hour()
                  ? Array.from({ length: 60 }, (_, i) => i).filter(
                    (m) => m < startDateValue.minute()
                  )
                  : [],
              disabledSeconds: (selectedHour, selectedMinute) =>
                selectedHour === startDateValue.hour() &&
                  selectedMinute === startDateValue.minute()
                  ? Array.from({ length: 60 }, (_, i) => i).filter(
                    (s) => s < startDateValue.second()
                  )
                  : [],          
          }
          }}

        onPressEnter={() => {
          if (selectedKeys[0].startDate && selectedKeys[0].endDate) {
            handleSearch(selectedKeys, confirm, dataIndex)
          }
        }}
        style={{ marginBottom: 8, display: 'block' }}
        />
      </div>
    </div>
  )
}
const InputAsDate2 = ({
  selectedKeys,
  setSelectedKeys,
  confirm,
  dataIndex,
  handleSearch,
}) => {
  const startDate = _.get(selectedKeys, '[0].startDate', null)

  const DateFormat = getDefaultDateFormat()

  const startDateValue = startDate ? moment(startDate, DateFormat) : ''

  return (
    <div>
      <div style={{ paddingBottom: 10 }}>
        <Text strong>
          {formatMessage({
            id: 'date.placeholder',
          })}
        </Text>
        <DatePicker
          autoFocus
          value={startDateValue}
          onChange={(e, data) => {
            setSelectedKeys(
              data
                ? [{ ...selectedKeys[0], startDate: data }]
                : [{ ...selectedKeys[0], startDate: null }]
            )
          }}
          format={DateFormat}
          onPressEnter={() => {
            if (selectedKeys[0].startDate && selectedKeys[0].endDate) {
              handleSearch(selectedKeys, confirm, dataIndex)
            }
          }}
          style={{ marginBottom: 8, display: 'block' }}
        />
      </div>
    </div>
  )
}
const InputAsDate3 = ({
  selectedKeys,
  setSelectedKeys,
  confirm,
  dataIndex,
  handleSearch,
}) => {
  const startDate = _.get(selectedKeys, '[0].startDate', null)
  const endDate = _.get(selectedKeys, '[0].endDate', null)
  const DateFormat = getDefaultDateFormat()

  const startDateValue = startDate ? moment(startDate, DateFormat) : ''
  const endDateValue = endDate ? moment(endDate, DateFormat) : ''

  return (
    <div>
      <div style={{ paddingBottom: 10 }}>
        <Text strong>
          {formatMessage({
            id: 'date.start.placeholder',
          })}
        </Text>
        <DatePicker
          autoFocus
          value={startDateValue}
          onChange={(e, data) => {
            setSelectedKeys(
              data
                ? [{ ...selectedKeys[0], startDate: data }]
                : [{ ...selectedKeys[0], startDate: null }]
            )
          }}
          format={DateFormat}
          onPressEnter={() => {
            if (selectedKeys[0].startDate && selectedKeys[0].endDate) {
              handleSearch(selectedKeys, confirm, dataIndex)
            }
          }}
          style={{ marginBottom: 8, display: 'block' }}
        />
      </div>

      <div>
        <Text strong>
          {formatMessage({
            id: 'date.end.placeholder',
          })}
        </Text>
        <DatePicker
          value={endDateValue}
          onChange={(e, data) => {
            setSelectedKeys(
              data
                ? [{ ...selectedKeys[0], endDate: data }]
                : [{ ...selectedKeys[0], endDate: null }]
            )
          }}
          format={DateFormat}
          onPressEnter={() => {
            if (selectedKeys[0].startDate && selectedKeys[0].endDate) {
              handleSearch(selectedKeys, confirm, dataIndex)
            }
          }}
          style={{ marginBottom: 8, display: 'block' }}
        />
      </div>
    </div>
  )
}

const InputAsNumber2 = ({
  titleID,
  selectedKeys,
  setSelectedKeys,
  confirm,
  dataIndex,
  handleSearch,
}) => {
  const min = _.get(selectedKeys, '[0].min', null)
  const max = _.get(selectedKeys, '[0].max', null)

  const minValue = min ?? ''
  const maxValue = max ?? ''

  return (
    <div>
      <div style={{ paddingBottom: 10 }}>
        <Text strong>
          {formatMessage({
            id: 'expressions.value.min',
          })}
        </Text>
        <InputNumber
          autoFocus
          negative
          value={minValue}
          onChange={value => {
            setSelectedKeys(
              value
                ? [{ ...selectedKeys[0], min: value }]
                : [{ ...selectedKeys[0], min: null }]
            )
          }}
          onPressEnter={() => {
            if (selectedKeys[0].min && selectedKeys[0].max) {
              handleSearch(selectedKeys, confirm, dataIndex)
            }
          }}
          style={{ marginBottom: 8, display: 'block', width: '100%' }}
        />
      </div>

      <div style={{ paddingBottom: 10 }}>
        <Text strong>
          {formatMessage({
            id: 'expressions.value.max',
          })}
        </Text>
        <InputNumber
          autoFocus
          negative
          value={maxValue}
          onChange={value => {
            setSelectedKeys(
              value
                ? [{ ...selectedKeys[0], max: value }]
                : [{ ...selectedKeys[0], max: null }]
            )
          }}
          onPressEnter={() => {
            if (selectedKeys[0].min && selectedKeys[0].max) {
              handleSearch(selectedKeys, confirm, dataIndex)
            }
          }}
          style={{ marginBottom: 8, display: 'block', width: '100%' }}
        />
      </div>
    </div>
  )
}

const SearchInput = props => {
  switch (props.type) {
    case searchType.number:
      return InputAsNumber(props)
    case searchType.text:
      return InputAsText(props)
    case searchType.date:
      return InputAsDate(props)
    case searchType.date2:
      return InputAsDate2(props)
    case searchType.number2:
      return InputAsNumber2(props)
    case searchType.date3:
      return InputAsDate3(props)

    default:
      return InputAsText(props)
  }
}

const HighlightText = ({ text, highlightText }) => {
  return (
    <Highlighter
      highlightStyle={{
        backgroundColor: '#87d068',
        color: 'black',
        fontWeight: 'bold',
        padding: 0,
      }}
      searchWords={[highlightText?.toString() || '']}
      autoEscape
      textToHighlight={text?.toString() || ''}
    />
  )
}

export const PlainText = ({ text }) => {
  return <Text>{text}</Text>
}

export const RenderCell = ({
  focussed,
  text,
  highlightText,
  record,
  onCustomRender,
}) => {
  if (onCustomRender) {
    return focussed
      ? onCustomRender(
        text,
        record,
        <HighlightText text={text} highlightText={highlightText} />
      )
      : onCustomRender(text, record, <PlainText text={text} />)
  }

  return focussed ? (
    <HighlightText text={text} highlightText={highlightText} />
  ) : (
    <PlainText text={text} />
  )
}

const RenderNumber = ({
  searchedColumn,
  dataIndex,
  searchText = {},
  text,
  record,
  onCustomRender,
}) => {
  if (searchedColumn !== dataIndex || isNaNumber(parseNumber(text))) {
    return onCustomRender ? onCustomRender(text, record) : text
  }

  const value = Number(parseNumber(text))
  const { min, max } = searchText

  if (!min || !max) {
    return onCustomRender ? onCustomRender(text, record) : text
  }

  const inRange = value >= min && value <= max

  return (
    <RenderCell
      focussed={inRange}
      text={text}
      highlightText={text}
      record={record}
      onCustomRender={onCustomRender}
    />
  )
}

const RenderText = ({
  searchedColumn,
  dataIndex,
  searchText,
  text,
  record,
  onCustomRender,
}) => {
  return (
    <RenderCell
      focussed={searchedColumn === dataIndex}
      text={text}
      highlightText={searchText}
      record={record}
      onCustomRender={onCustomRender}
    />
  )
}

export const RenderDate = ({
  searchedColumn,
  dataIndex,
  text,
  record,
  onCustomRender,
}) => {
  return (
    <RenderCell
      focussed={searchedColumn === dataIndex}
      text={text}
      highlightText={text}
      record={record}
      onCustomRender={onCustomRender}
    />
  )
}

const FilterNumber = ({ record, dataIndex, value }) => {
  if (
    !value ||
    !record[dataIndex] ||
    isNaNumber(parseNumber(record[dataIndex]))
  )
    return ''

  const { min, max } = value
  const itemValue = Number(parseNumber(record[dataIndex]))

  return itemValue >= min && itemValue <= max
}

export const FilterText = ({ record, dataIndex, value }) => {
  return record[dataIndex]
    ? record[dataIndex]
      .toString()
      .toLowerCase()
      .includes(value.toLowerCase())
    : ''
}

export const FilterDate = ({ record, dataIndex, value }) => {
  const DateTimeFormat = getDefaultDateTimeFormat()

  return record[dataIndex]
    ? moment(record[dataIndex], DateTimeFormat).isBetween(
      moment(value.startDate, DateTimeFormat),
      moment(value.endDate, DateTimeFormat)
    )
    : ''
}

const FilterDate2 = ({ record, dataIndex, value }) => {
  const DateFormat = getDefaultDateFormat()
  return record[dataIndex]
    ? moment(record[dataIndex], DateFormat).isSame(
      moment(value.startDate, DateFormat),
      'day'
    )
    : ''
}

const FilterDate3 = ({ record, dataIndex, value }) => {
  const DateFormat = getDefaultDateFormat()
  return record[dataIndex]
    ? moment(record[dataIndex], DateFormat).isBetween(
      moment(value.startDate, DateFormat),
      moment(value.endDate ?? value.startDate, DateFormat),
      null,
      '[]'
    )
    : ''
}

export const Footer = ({
  dataIndex,
  selectedKeys,
  clearFilters,
  confirm,
  handleSearch,
  handleReset,
}) => {
  return (
    <Space>
      <Button
        type="primary"
        onClick={() => {
          handleSearch(selectedKeys, confirm, dataIndex)
        }}
        icon={<SearchOutlined />}
        size="small"
        style={{ width: 100 }}
      >
        {formatMessage({
          id: 'expressions.search',
        })}
      </Button>
      <Button
        onClick={() => handleReset(clearFilters, confirm)}
        size="small"
        style={{ width: 100 }}
      >
        {formatMessage({
          id: 'expressions.clear',
        })}
      </Button>
    </Space>
  )
}

export const getColumnSearchProps = ({
  dataIndex,
  type,
  titleID,
  searchText,
  searchedColumn,
  handleSearch,
  handleReset,
  onCustomRender,
}) =>
  type === searchType.none
    ? {}
    : {
      filterDropdown: ({
        setSelectedKeys,
        selectedKeys,
        confirm,
        clearFilters,
      }) => {
        return (
          <div style={{ padding: 8 }}>
            {SearchInput({
              titleID,
              selectedKeys,
              setSelectedKeys,
              confirm,
              dataIndex,
              handleSearch,
              type,
            })}
            <Footer
              dataIndex={dataIndex}
              selectedKeys={selectedKeys}
              clearFilters={clearFilters}
              confirm={confirm}
              handleReset={handleReset}
              handleSearch={handleSearch}
            />
          </div>
        )
      },

      filterIcon: filtered => (
        <SearchOutlined style={{ color: filtered ? '#44d1dd' : undefined }} />
      ),
      onFilter: (value, record) => {
        switch (type) {
          case searchType.number:
            return FilterNumber({ record, dataIndex, value })

          case searchType.text:
            return FilterText({ record, dataIndex, value })

          case searchType.date:
            return FilterDate({ record, dataIndex, value })

          case searchType.date2:
            return FilterDate2({ record, dataIndex, value })

          case searchType.number2:
            return FilterNumber({ record, dataIndex, value })

          case searchType.date3:
            return FilterDate3({ record, dataIndex, value })

          default:
            return FilterText({ record, dataIndex, value })
        }
      },
      render: (text, record) => {
        switch (type) {
          case searchType.number:
            return RenderNumber({
              searchedColumn,
              dataIndex,
              searchText,
              text,
              record,
              onCustomRender,
            })

          case searchType.text:
            return RenderText({
              searchedColumn,
              dataIndex,
              searchText,
              text,
              record,
              onCustomRender,
            })
          case searchType.date:
            return RenderDate({
              searchedColumn,
              dataIndex,
              text,
              record,
              onCustomRender,
            })
          case searchType.date2:
            return RenderDate({
              searchedColumn,
              dataIndex,
              text,
              record,
              onCustomRender,
            })
          case searchType.number2:
            return RenderNumber({
              searchedColumn,
              dataIndex,
              searchText,
              text,
              record,
              onCustomRender,
            })
          case searchType.date3:
            return RenderDate({
              searchedColumn,
              dataIndex,
              text,
              record,
              onCustomRender,
            })

          default:
            return text
        }
      },
    }

export const formatDateTimeFuel = (date, utc = false) => {
  if (!date) return ''

  let timeZone = getCookies('GMT')
  if (
    timeZone &&
    typeof date === 'string' &&
    moment(date, moment.ISO_8601, true).isValid()
  ) {
    const utcZero = moment.utc(date)
    return utcZero
      .clone()
      .utcOffset(timeZone)
      .format(getDefaultDateTimeFormat())
  }

  return moment(date)
    .utc(utc)
    .format(getDefaultDateTimeFormat())
}

export const revertFormatDateTimeFuel = (
  formattedDate,
  format = getDefaultDateTimeFormat()
) => {
  if (!formattedDate) return null
  let offsetUTC = getCookies('GMT')
  if (offsetUTC) {
    const date = momentTz(formattedDate, format)
    const offsetHours = parseInt(offsetUTC, 10)
    return date
      .clone()
      .subtract(offsetHours, 'hours')
      .format(format)
  }
  return formattedDate
}

export const formatDateTime = (date, inputFormat, utc = false) => {
  if (!date) return ''

  if (inputFormat)
    return moment(
      typeof date === 'string' ? date.replace('Z', '') : date,
      inputFormat
    )
      .utc(utc)
      .format(getDefaultDateTimeFormat())

  return moment(date)
    .utc(utc)
    .format(getDefaultDateTimeFormat())
}

export const formatDate = date => {
  if (!date) return ''

  return moment(date)
    .utc(false)
    .format(getDefaultDateFormat())
}

export const formatDateweekFormat = (date, inputFormat, utc = false) => {
  if (!date) return ''

  const currentYear = new Date().getFullYear()
  const dateString = `${date}/${currentYear}`

  const momentDate = moment(dateString, `${inputFormat}/YYYY`)

  if (!momentDate.isValid()) {
    return 'Invalid date'
  }

  return momentDate.utc(utc).format(getDefaultweekFormat())
}

export const formatTime = date => {
  if (!date) return ''
  return moment(date)
    .utc(false)
    .format('HH:mm:ss')
}

export const formatYesNo = (
  yes,
  yesWorldId = 'expressions.yes',
  noWordId = 'expressions.no'
) => {
  if (yes === undefined || yes === null) return ''
  return yes
    ? formatMessage({ id: yesWorldId })
    : formatMessage({ id: noWordId })
}

export const formatActiveConclude = (
  yes,
  activeWorldId = 'expressions.actived',
  concludeWordId = 'expressions.conclude'
) => {
  if (yes === undefined || yes === null) return ''
  return +yes === 1
    ? formatMessage({ id: activeWorldId })
    : formatMessage({ id: concludeWordId })
}

export const formatNumber = (number, decimals = 2) => {
  if (number === undefined || number === null) return ''

  var language = getLocale().toLowerCase()

  switch (language) {
    case 'en-us':
      return number.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    case 'pt-br':
      return number.toLocaleString('pt-BR', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    case 'es-es':
      return number.toLocaleString('es-ES', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    default:
      return number.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
  }
}

export const createChooseMenu = (textIDs, labels) => {
  const texts = textIDs.map(id => formatMessage({ id }).toUpperCase())
  const _labels = labels || texts

  return texts.map((text, index) => {
    return {
      text: text,
      value: _labels[index],
    }
  })
}

export const convertLanguageCurrentDate = () => {
  var currentDate
  var language = getLocale().toLowerCase()

  switch (language) {
    case 'en-us':
      currentDate = moment()
        .locale('en')
        .format('LLL')
      break
    case 'pt-br':
      currentDate = moment()
        .locale('br')
        .format('LLL')
      break
    case 'es-es':
      currentDate = moment()
        .locale('es')
        .format('LLL')
      break
    default:
      currentDate = moment().format('LLL')
  }
  return currentDate
}

export const getDateTypeColumns = tabColumns => {
  const columns = tabColumns.filter(item =>
    [searchType.date, searchType.date2, searchType.date3].includes(item.type)
  )

  return columns.map(({ name }) => name)
}

export const validateDateDiff = (dateStart, dateEnd, qtdHoras) => {
  let diffHours = moment.utc(dateEnd).diff(moment.utc(dateStart), 'hours')

  if (diffHours > qtdHoras) {
    const message =
      formatMessage({ id: 'resportSpeedRecord.message.validation.Data' }) +
      `${qtdHoras}h`
    openNotificationWithIcon('warning', message)

    return false
  }

  return true
}

export const strSorter = fieldName => {
  return (itemA, itemB) => {
    const a = typeof itemA[fieldName] === 'string' ? itemA[fieldName] : ''
    const b = typeof itemB[fieldName] === 'string' ? itemB[fieldName] : ''
    return a.localeCompare(b)
  }
}

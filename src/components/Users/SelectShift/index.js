import { notification, Select } from 'antd'
import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'
// import { formatMessage } from 'umi';
import { fetchShifts } from './services/api'

const { Option } = Select

function SelectShift({
  onChange,
  value,
  disabled,
  initialValue,
  initialDate,
  finalDate,
  report,
  ShiftID,
  dataShift,
  allowSelectAll = false,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [select, setSelect] = useState([])

  const openNotificationWithIcon = (
    type,
    returnMenssage,
    returnDescription
  ) => {
    notification[type]({
      message: returnMenssage,
      description: returnDescription,
    })
  }

  async function loadData() {
    setData([])
    setLoading(true)

    const result = await fetchShifts({ initialDate, finalDate })

    if (_.isArray(result) && result.length > 0) {
      setData(result.sort((a, b) => a.IDTurno - b.IDTurno))
    } else {
      openNotificationWithIcon(
        'error',
        formatMessage({ id: 'turns.not.found' }),
        ''
      )
    }
    setLoading(false)
  }

  function getSelect(dataShift) {
    const uniqueSelectItens = [...new Set(dataShift.map(data => data.Turno))]

    return setSelect(uniqueSelectItens)
  }

  function handleSelect(id) {
    const item = data.find(item => item.IDTurno === id)
    onChange && onChange(id, item)
  }

  useEffect(() => {
    if (report) {
      getSelect(dataShift)
    } else {
      loadData()
    }
  }, [value, initialDate, finalDate, ShiftID, dataShift])

  return (
    <Select
      data-test-id="select-shift"
      style={{ minWidth: 200 }}
      defaultValue={initialValue}
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'turn.select' })}
      size="default"
      optionFilterProp="children"
      onChange={handleSelect}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value}
      disabled={disabled}
      {...rest}
    >
      {(report || allowSelectAll) && (
        <Option key={-1} value={-1}>
          {formatMessage({
            id: 'expressions.all',
          })}
        </Option>
      )}
      {report
        ? select.map(item => (
            <Option key={item} value={item}>
              {item}
            </Option>
          ))
        : data.map(item => (
            <Option key={item.IDTurno} value={item.IDTurno}>
              {item.Descricao}
            </Option>
          ))}
    </Select>
  )
}

export default memo(SelectShift)

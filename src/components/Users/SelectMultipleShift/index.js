import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import SelectMultipleBase from '@/components/SelectMultipleBase'
import { fetchShifts } from './services/api'
import styles from './index.less'

function SelectMultipleShift({
  onChange,
  value,
  disabled,
  initialValue,
  initialDate,
  finalDate,
  ShiftID,
  dataShift,
  allowClear = false,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)
    try {
      const result = await fetchShifts({ initialDate, finalDate })
      if (result && Array.isArray(result)) {
        setData(result.sort((a, b) => a.IDTurno - b.IDTurno))
      }
    } finally {
      setLoading(false)
    }
  }

  async function loadExternalData() {
    setData([])
    setLoading(true)
    const result = dataShift
    setData(result || [])
    setLoading(false)
  }

  useEffect(() => {
    _.isArray(dataShift) ? loadExternalData() : loadData()
  }, [initialDate, finalDate, ShiftID, dataShift])

  return (
    <SelectMultipleBase
      className={styles.inputStyle}
      size="default"
      placeholder={formatMessage({ id: 'turn.select' })}
      optionFilterProp="children"
      onChange={onChange}
      allowClear={allowClear}
      filterOption={(input, option) =>
        option.label
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value}
      disabled={disabled}
      options={data}
      fieldLabel="Descricao"
      fieldValue="IDTurno"
      {...rest}
    />
  )
}

export default memo(SelectMultipleShift)

import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import SelectMultipleBase from '@/components/SelectMultipleBase'
import { fetchTeams } from './services/api'
import styles from './index.less'

function SelectMultipleTeam({
  onChange,
  value,
  disabled,
  dataTeams,
  allowClear = false,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)
    try {
      const result = await fetchTeams()
      if (result && Array.isArray(result)) {
        setData(result)
      }
    } finally {
      setLoading(false)
    }
  }

  async function loadExternalData() {
    setData([])
    setLoading(true)
    const result = dataTeams
    setData(result || [])
    setLoading(false)
  }

  useEffect(() => {
    _.isArray(dataTeams) ? loadExternalData() : loadData()
  }, [dataTeams])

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
      fieldValue="TurmaID"
      {...rest}
    />
  )
}

export default memo(SelectMultipleTeam)

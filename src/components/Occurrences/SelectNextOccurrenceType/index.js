import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { formatMessage } from 'umi';
import { fetchOccurrencesType } from './services/api'

const { Option } = Select

function SelectNextOccurrenceType({ onChange, value, disabled, descricao }) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)

    const result = await fetchOccurrencesType()

    if (result.length > 0) {
      setData(result)
    }

    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [value])

  return (
    <Select
      showSearch
      className={styles.inputStyle}
      placeholder={formatMessage({
        id: 'occurrence.placeholder.selectNextOccurrence',
      })}
      size="default"
      optionFilterProp="children"
      onChange={onChange}
      filterOption={(input, option) =>
        option.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value}
      disabled={disabled}
      allowClear={true}
    >
      {data.map(item => (
        <Option key={item.OcorrenciaTipoID} value={item.OcorrenciaTipoID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectNextOccurrenceType)

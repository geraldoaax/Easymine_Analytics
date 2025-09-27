import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import { fetchActivitiesActiveOrParalyzed } from './services/api'
import styles from './index.less'

const { Option } = Select

function SelectOperationActivity({ onChange, value, disabled }) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])

    setLoading(true)

    const result = await fetchActivitiesActiveOrParalyzed()

    if (result.data.length > 0) {
      const resultData = result.data
      setData(resultData)
    }
    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [])

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'activity.placeholder.title' })}
      size="default"
      optionFilterProp="children"
      onChange={onChange}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value}
      disabled={disabled}
    >
      {data.map(item => (
        <Option key={item.FrenteID} value={item.FrenteID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectOperationActivity)

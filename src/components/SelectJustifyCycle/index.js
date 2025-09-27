import React, { useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { formatMessage } from 'umi'
import { list } from './services/api'

const { Option } = Select

function SelectJustifyCycle({ onChange, value, disabled }) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])

    setLoading(true)

    let result = await list()
    console.log(result)

    if (_.isArray(result?.data) && result?.total > 0) {
      const resultFilters = result?.data.filter(item => item.Ativo === true)
      setData(resultFilters)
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
      placeholder={formatMessage({
        id: 'cycle.justifications.description.validation',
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
        <Option
          key={item.CicloJustificativaID}
          value={item.CicloJustificativaID}
        >
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default SelectJustifyCycle

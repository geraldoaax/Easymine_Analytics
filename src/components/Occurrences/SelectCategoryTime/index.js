import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { formatMessage } from 'umi'
import { fetchCategoryTime } from './services/api'

const { Option } = Select

function SelectCategoryTime({ onChange, value, disabled, HM = false }) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])

    setLoading(true)

    const result = await fetchCategoryTime()

    if (_.isArray(result) && result.length > 0) {
      if (HM) {
        const onlyHm = result.filter(({ Cod }) => Cod.indexOf('HM') > -1)
        setData(onlyHm)
      } else setData(result)
    }

    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [value])

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({
        id: 'maintenanceservices.placeholder.selectTimeCategory',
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
        <Option key={item.idCategoriasTempo} value={item.idCategoriasTempo}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectCategoryTime)

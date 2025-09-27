import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { formatMessage } from 'umi'
import { fetchMaterialSpecification } from './services/api'

const { Option } = Select

function SelectMaterialSpecification({
  onChange,
  value,
  disabled,
  allowSelectAll = false,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])

    setLoading(true)

    const result = await fetchMaterialSpecification()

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
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'general.option.description' })}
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
      {...rest}
    >
      {allowSelectAll && (
        <Option key={-1} value={-1}>
          {formatMessage({ id: 'expressions.all' })}
        </Option>
      )}
      {data.map(item => (
        <Option key={item.IDMaterial} value={item.IDMaterial}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectMaterialSpecification)

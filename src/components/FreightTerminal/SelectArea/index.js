import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { formatMessage } from 'umi'
import { listAreas } from './services/api'

const { Option } = Select

function SelectArea({
  onChange,
  value,
  disabled,
  allowSelectAll = false,
  externalData,
  allowClear = true,
  extraOption,
  dontGetAssociated = false,
  activeOnly = false,
  getByClientID,
  materialID,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])

    setLoading(true)
    const result = await listAreas({
      activeOnly,
      dontGetAssociated,
      getByClientID,
      materialID,
    })

    if (result && Array.isArray(result)) {
      setData(result)
    }
    setLoading(false)
  }

  async function loadExternalData() {
    setData([])
    setLoading(true)

    const result = externalData.sort((a, b) =>
      a.Descricao.localeCompare(b.Descricao)
    )

    setData(result || [])
    setLoading(false)
  }

  useEffect(() => {
    _.isArray(externalData) ? loadExternalData() : loadData()
  }, [externalData, getByClientID])

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'field.area' })}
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
      allowClear={allowClear}
      {...rest}
    >
      {allowSelectAll && (
        <Option key={-1} value={-1}>
          {formatMessage({ id: 'expressions.all' })}
        </Option>
      )}
      {extraOption && (
        <Option key={extraOption.value} value={extraOption.value}>
          {extraOption.label}
        </Option>
      )}
      {_.uniqBy(data).map(item => (
        <Option key={item.AreaID} value={item.AreaID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectArea)

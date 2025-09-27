import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { Select } from 'antd'
import { list } from './services/api'
import styles from './index.less'

const { Option } = Select

function SelectChargingProgramming({
  onChange,
  value,
  disabled,
  allowSelectAll = false,
  externalData,
  allowClear = false,
  extraOption,
  StatusID,
  ExcludeStatusID,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])

    setLoading(true)
    const result = await list({
      StatusID,
      ExcludeStatusID,
    })

    if (result && Array.isArray(result)) {
      setData(result)
    }
    setLoading(false)
  }

  async function loadExternalData() {
    setData([])
    setLoading(true)

    const result = externalData.sort((a, b) => a.Trem.localeCompare(b.Trem))

    setData(result || [])
    setLoading(false)
  }

  useEffect(() => {
    _.isArray(externalData) ? loadExternalData() : loadData()
  }, [externalData])

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'outputMovementsTC.select.charging.programming' })}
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
        <Option
          key={item.ProgramacaoFerroviariaID}
          value={item.ProgramacaoFerroviariaID}
        >
          {item.Trem}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectChargingProgramming)

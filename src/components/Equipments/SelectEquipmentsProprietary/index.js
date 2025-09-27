import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'
import { fetchEquipmentsProprietary } from './services/api'

const { Option } = Select

function SelectEquipmentsProprietary({
  onChange,
  value,
  disabled,
  allowSelectAll,
  externalData,
  allowClear = false,
  extraOption,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])

    setLoading(true)

    const result = await fetchEquipmentsProprietary()

    if (result?.length > 0) {
      setData(result)
    }
    setLoading(false)
  }

  async function loadExternalData() {
    setData([])
    setLoading(true)

    const result = externalData

    setData(result || [])
    setLoading(false)
  }

  useEffect(() => {
    _.isArray(externalData) ? loadExternalData() : loadData()
  }, [value, , externalData])

  return (
    <Select
      className={styles.inputStyle}
      // style={{ maxWidth: 300 }}
      size="default"
      placeholder={formatMessage({ id: 'equipment.select.proprietary' })}
      optionFilterProp="children"
      onChange={onChange}
      allowClear={allowClear}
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
      {extraOption && (
        <Option key={extraOption.value} value={extraOption.value}>
          {extraOption.label}
        </Option>
      )}
      {_.uniqBy(data, 'EquipamentoProprietarioID').map(item => (
        <Option
          key={item.EquipamentoProprietarioID}
          value={item.EquipamentoProprietarioID}
        >
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectEquipmentsProprietary)

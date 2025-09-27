import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { formatMessage } from 'umi'
import { listClients } from './services/api'

const { Option } = Select

function SelectClient({
  onChange,
  value,
  disabled,
  allowSelectAll = false,
  externalData,
  allowClear = false,
  extraOption,
  getSelectedClientData,
  getByMaterialID,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])

    setLoading(true)
    const result = await listClients({ getByMaterialID })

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
  }, [externalData, getByMaterialID])

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'field.client' })}
      size="default"
      optionFilterProp="children"
      onChange={(value, option) => {
        onChange && onChange(value, option)
        getSelectedClientData && getSelectedClientData(option)
      }}
      filterOption={(input, option) =>
        option.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0 ||
        option.cnpj
          .replace(/[./-]/g, '')
          .toString()
          .indexOf(input.toString().replace(/[./-]/g, '')) >= 0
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
        <Option key={item.ClienteID} value={item.ClienteID} cnpj={item.CNPJ}>
          {item.Nome}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectClient)

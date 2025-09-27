import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { formatMessage } from 'umi'
import { fetch, fetchOnlyLink, fetchOnlyLinkAssociation } from './services/api'

const { Option } = Select

function SelectSourceSubclassification({
  onChange,
  value,
  disabled,
  allowSelectAll = false,
  OrigemID = null,
  tipoMaterial = null,
  loadAllgrouping = false,
  SectorID,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)

    let result

    if (OrigemID) {
      result = await fetchOnlyLinkAssociation({ OrigemID })
      if (result.length > 0) {
        setData(result)
        // Verifica se há apenas um item e faz o autoselect
        if (result.length === 1) {
          const singleItem = result[0]
          onChange && onChange(singleItem.AgrupamentoOrigemID, result)
        }
      }
    } else if (tipoMaterial) {
      result = await fetch({ tipoMaterial })
      if (result.length > 0) {
        setData(result)
        // Verifica se há apenas um item e faz o autoselect
        if (result.length === 1) {
          const singleItem = result[0]
          onChange && onChange(singleItem.AgrupamentoOrigemID, result)
        }
      }
    } else if (loadAllgrouping === true) {
      result = await fetch({})
      if (result.length > 0) {
        setData(result)
        // Verifica se há apenas um item e faz o autoselect
        if (result.length === 1) {
          const singleItem = result[0]
          onChange && onChange(singleItem.AgrupamentoOrigemID, result)
        }
      }
    } else {
      setData([])
    }

    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [value, tipoMaterial, SectorID, OrigemID])

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({
        id: 'activity.placeholder.SelectSourceGrouping',
      })}
      size="default"
      optionFilterProp="children"
      onChange={(id, option) => {
        onChange && onChange(id, data)
      }}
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
      {...rest}
    >
      {allowSelectAll && (
        <Option key={-1} value={-1}>
          {formatMessage({ id: 'expressions.all' })}
        </Option>
      )}
      {data.map(item => (
        <Option key={item.AgrupamentoOrigemID} value={item.AgrupamentoOrigemID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectSourceSubclassification)

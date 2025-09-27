import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import { fetchSelectEquipmentTag } from './services/api'
import styles from './index.less'

const { Option } = Select

function SelectEquipamentTagWithTracking({
  onChange,
  value,
  disabled,
  SetorID,
  EquipamentoTipoRastreamentoID,
  startDate,
  endDate,
  externalData,
  allowClear = false,
  allowSelectAll = false,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)

    const result = await fetchSelectEquipmentTag({
      SetorID,
      EquipamentoTipoRastreamentoID,
      startDate,
      endDate,
    })

    if (_.isArray(result)) {
      if (result.length === 1) onChange(result[0].EquipamentoID)
      if (result.length === 0) onChange(null)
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
  }, [
    value,
    SetorID,
    EquipamentoTipoRastreamentoID,
    externalData,
    startDate,
    endDate,
  ])

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'equipment.tag.placeholder' })}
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
      allowClear={allowClear}
      style={{ minWidth: 220 }}
    >
      {allowSelectAll && (
        <Option key={-1} value={-1}>
          TODOS
        </Option>
      )}
      {data
        ? _.uniqBy(data, 'EquipamentoID').map(item => (
            <Option key={item.EquipamentoID} value={item.EquipamentoID}>
              {`${item.TagPrefixo}-${item.TagNumero}`}
            </Option>
          ))
        : null}
    </Select>
  )
}

export default memo(SelectEquipamentTagWithTracking)

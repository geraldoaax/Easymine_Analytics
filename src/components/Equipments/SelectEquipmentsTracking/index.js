import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'
import { fetchEquipmentsTracking } from './services/api'

const { Option } = Select

function SelectEquipmentsTracking({
  onChange,
  value,
  disabled,
  report,
  dataEquipmentTracker,
  externalData,
  allowSelectAll = false,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [select, setSelect] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)

    const result = await fetchEquipmentsTracking()

    if (result.length > 0) {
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

  function getSelect(dataEquipmentTracker) {
    const uniqueSelectItens = [
      ...new Set(dataEquipmentTracker.map(data => data.Rastreamento)),
    ]
    return setSelect(uniqueSelectItens)
  }

  useEffect(() => {
    if (report) {
      getSelect(dataEquipmentTracker)
    } else {
      _.isArray(externalData) ? loadExternalData() : loadData()
    }
  }, [value, dataEquipmentTracker, externalData])

  return (
    <Select
      className={styles.inputStyle}
      style={{ minWidth: 150 }}
      showSearch
      placeholder={formatMessage({ id: 'equipment.select.tracking' })}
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
      {(report || allowSelectAll) && (
        <Option key={-1} value={-1}>
          {formatMessage({ id: 'expressions.all', })}
        </Option>
      )}
      {report
        ? select.map(item => (
          <Option key={item} value={item}>
            {item}
          </Option>
        ))
        : _.uniqBy(data, 'EquipamentoTipoRastreamentoID').map(item => (
          <Option
            key={item.EquipamentoTipoRastreamentoID}
            value={item.EquipamentoTipoRastreamentoID}
          >
            {item.Descricao}
          </Option>
        ))}
    </Select>
  )
}

export default memo(SelectEquipmentsTracking)

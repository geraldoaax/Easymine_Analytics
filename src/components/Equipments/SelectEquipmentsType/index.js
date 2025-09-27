import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import { fetchEquipmentsType } from './services/api'
import styles from './index.less'

const { Option } = Select

function SelectEquipmentsType({
  onChange,
  value,
  disabled,
  SetorID,
  EquipamentoTipoRastreamentoID,
  report,
  dataEquipmentType,
  equipmentTypeID,
  allowSelectAll = false,
  allowClear = false,
  minWidth = 200,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [select, setSelect] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)

    const result = await fetchEquipmentsType({
      SetorID,
      EquipamentoTipoRastreamentoID,
    })

    if (result.length > 0) {
      setData(result.filter(({ EquipamentoTipoID }) => EquipamentoTipoID !== 0))
    }
    setLoading(false)
  }

  function getSelect(dataEquipmentType) {
    const uniqueSelectItens = [
      ...new Set(dataEquipmentType.map(data => data.EquipamentoTipo)),
    ]
    return setSelect(uniqueSelectItens)
  }

  useEffect(() => {
    if (report) {
      getSelect(dataEquipmentType)
    } else {
      loadData()
    }
  }, [
    value,
    SetorID,
    EquipamentoTipoRastreamentoID,
    dataEquipmentType,
    equipmentTypeID,
  ])

  return (
    <Select
      style={{ minWidth }}
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'equipmentType.select.placeholder' })}
      size="default"
      allowClear={allowClear}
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
    >
      {report && (
        <Option key={'TODOS'} value={-1}>
          TODOS
        </Option>
      )}
      {allowSelectAll && (
        <Option key={-1} value={-1}>
          {formatMessage({ id: 'expressions.all', }).toUpperCase()}
        </Option>
      )}
      {report
        ? select.map(item => (
          <Option key={item} value={item}>
            {item}
          </Option>
        ))
        : data.map(item => (
          <Option key={item.EquipamentoTipoID} value={item.EquipamentoTipoID}>
            {item.Descricao}
          </Option>
        ))}
    </Select>
  )
}

export default memo(SelectEquipmentsType)

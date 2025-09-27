import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import _ from 'lodash'
import { formatMessage } from 'umi'
import styles from './index.less'
import { fetchEquipmentsModel } from './services/api'

const { Option } = Select

function SelectEquipmentsModel({
  onChange,
  value,
  disabled,
  SetorID,
  report,
  EquipamentoTipoRastreamentoID,
  externalData,
  dataEquipmentModel,
  equipmentModelID,
  allowSelectAll = false,
  tipoMaterial = null,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [select, setSelect] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)

    const result = await fetchEquipmentsModel({
      SetorID,
      EquipamentoTipoRastreamentoID,
      tipoMaterial,
    })
    if (_.isArray(result)) {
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

  function getSelect(dataEquipmentModel) {
    const uniqueSelectItens = [
      ...new Set(dataEquipmentModel.map(data => data.EquipamentoModelo)),
    ]
    return setSelect(uniqueSelectItens)
  }

  useEffect(() => {
    if (report) {
      getSelect(dataEquipmentModel)
    } else {
      _.isArray(externalData) ? loadExternalData() : loadData()
    }
  }, [
    value,
    SetorID,
    EquipamentoTipoRastreamentoID,
    dataEquipmentModel,
    equipmentModelID,
    externalData,
    tipoMaterial,
  ])

  return (
    <Select
      style={{ minWidth: 200 }}
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'equipment.select.model' })}
      size="default"
      optionFilterProp="children"
      onChange={id => {
        onChange && onChange(id, data)
      }}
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
          {formatMessage({ id: 'expressions.all' })}
        </Option>
      )}
      {report
        ? select.map(item => (
            <Option key={item} value={item}>
              {item}
            </Option>
          ))
        : _.uniqBy(data, 'EquipamentoModeloID').map(item => (
            <Option
              key={item.EquipamentoModeloID}
              value={item.EquipamentoModeloID}
            >
              {item.Descricao}
            </Option>
          ))}
    </Select>
  )
}

export default memo(SelectEquipmentsModel)

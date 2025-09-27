import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage, getLocale } from 'umi'
import { getEquipmentType } from './services/api'
import styles from './index.less'

const { Option } = Select

function SelectEquipmentsType({
  onChange,
  getDataEquipmentType,
  value,
  disabled,
  EquipamentoTipoID,
  report,
  dataEquipmentType,
  allowSelectAll = false,
  allowClear = false,
  showInactive = false,
  disableInactive = true,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [select, setSelect] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)
    await getEquipmentType()
      .then(result => {
        if (result && result.length) {
          result.sort((a, b) => (String(a.Descricao).toLowerCase()).localeCompare(String(b.Descricao).toLowerCase(), getLocale(), { numeric: true }))
          setData(result.filter(({ EquipamentoTipoID }) =>
            EquipamentoTipoID !== 0))

          if (value && value != -1) {
            getDataEquipmentType && getDataEquipmentType(result.find(({ EquipamentoTipoID }) => EquipamentoTipoID === value))
            onChange(value)
          }
        }
      })
      .catch(err => console.log(err))
      .finally(setLoading(false))
  }

  function getSelect(dataEquipmentType) {
    const uniqueSelectItens = [
      ...new Set(dataEquipmentType.map(data => data.EquipamentoTipoID)),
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
    EquipamentoTipoID,
    dataEquipmentType,
  ])

  return (
    <Select
      style={{ minWidth: 200 }}
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'equipmentType.select.placeholder' })}
      size="default"
      allowClear={allowClear}
      optionFilterProp="children"
      onChange={(value) => {
        onChange(value)
        getDataEquipmentType && getDataEquipmentType(data.find(tank => tank.EquipamentoTipoID === value))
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
      data-test-id="select-add-tank"
    >
      {report && (
        <Option key={'TODOS'} value={-1}>
          TODOS
        </Option>
      )}
      {allowSelectAll && (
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
        : data.map(item => (
          <Option
            key={item.EquipamentoTipoID}
            value={item.EquipamentoTipoID}
            disabled={disableInactive && !item.Ativo}
            hidden={!showInactive && !item.Ativo}
          >
            {item.Descricao}
          </Option>
        ))}
    </Select>
  )
}

export default memo(SelectEquipmentsType)

import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage, getLocale } from 'umi'
import { getSupplyPoints } from './services/api'
import styles from './index.less'

const { Option } = Select

function SelectSupplyPoint({
  onChange,
  getDataSupplyPoint,
  value,
  disabled,
  TanqueLocalID,
  report,
  dataLocalAbastecimento,
  showTrains = true,
  showStations = true,
  allowSelectAll = false,
  allowClear = false,
  showInactive = false,
  disableInactive = true,
  size = "default",
  dataTestId = "select-add-supply.point"
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [select, setSelect] = useState([])

  async function loadData() {
    if (dataLocalAbastecimento) {
      setData(dataLocalAbastecimento.filter(({ TanqueLocalID, EquipamentoID }) => {
        return TanqueLocalID !== 0
          && showTrains === true
          ? EquipamentoID !== 0
          : EquipamentoID === 0
      }))
      return dataLocalAbastecimento
    }
    return await getSupplyPoints()
      .then((result) => {
        if (result && _.isArray(result) && result.length) {
          result.sort((a, b) => (String(a.Descricao).toLowerCase()).localeCompare(String(b.Descricao).toLowerCase(), getLocale(), { numeric: true }))
          setData(result.filter(({ TanqueLocalID, EquipamentoID }) => {
            if (TanqueLocalID === 0) return false
            if (showTrains === false && EquipamentoID !== 0) return false
            if (showStations === false && EquipamentoID === 0) return false
            return true
          }))
          return result
        }
        return []
      })
      .catch(err => {
        console.log(err)
        return []
      })
  }

  function getSelect(dataLocalAbastecimento) {
    const uniqueSelectItens = [
      ...new Set(dataLocalAbastecimento.map(data => data.TanqueLocalID)),
    ]
    return setSelect(uniqueSelectItens)
  }

  useEffect(() => {
    setData([])
    setLoading(true)
    loadData()
      .then((result) => {
        if (value != -1) {
          getDataSupplyPoint && getDataSupplyPoint(result?.find(({ TanqueLocalID }) =>
            TanqueLocalID === value
          ))
        }
        setLoading(false)
      })
  }, [
    value,
    TanqueLocalID,
    dataLocalAbastecimento,
    showTrains
  ])

  return (
    <Select
      style={{ minWidth: 200 }}
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({
        id: showStations
          ? 'supplyPoint.select.placeholder'
          : 'comboio.select.placeholder'
      })}
      size={size}
      allowClear={allowClear}
      optionFilterProp="children"
      onChange={(value) => onChange(value, data.find(({ TanqueLocalID }) => TanqueLocalID === value))}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value}
      disabled={disabled}
      data-test-id={dataTestId}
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
            key={item.TanqueLocalID}
            value={item.TanqueLocalID}
            disabled={disableInactive && !item.Ativo}
            hidden={!showInactive && !item.Ativo}
          >
            {item.Descricao}
          </Option>
        ))}
    </Select>
  )
}

export default memo(SelectSupplyPoint)

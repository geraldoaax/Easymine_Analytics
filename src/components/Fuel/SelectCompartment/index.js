import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage, getLocale } from 'umi'
import { getUnitMeasurement } from './services/api'
import styles from './index.less'

const { Option } = Select

function SelectCompartment({
  onChange,
  getDataCompartment = null,
  value,
  disabled,
  CompartimentoID,
  tankID = -1,
  selectFirst = false,
  report,
  dataCompartimento,
  allowSelectAll = false,
  allowClear = false,
  showInactive = false,
  disableInactive = true,
  size = "default",
  dataTestId = "select-add-compartment"
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [dataByLocal, setDataByLocal] = useState([])
  const [select, setSelect] = useState([])

  async function loadData() {
    setData([])
    setDataByLocal([])
    setLoading(true)

    await getUnitMeasurement()
      .then(result => {
        if (result.length > 0) {
          result.sort((a, b) => (String(a.Descricao).toLowerCase()).localeCompare(String(b.Descricao).toLowerCase(), getLocale(), { numeric: true }))
          setData(result.filter(({ CompartimentoID }) =>
            CompartimentoID !== 0))

          if (tankID && tankID != -1) {
            const filteredData = result.filter(({ TanqueID }) =>
              TanqueID === tankID
            )
            setDataByLocal(filteredData)
          }

          if (value !== -1) {
            getDataCompartment && getDataCompartment(
              result.find(({ CompartimentoID }) =>
                CompartimentoID === value
              ))
          }
        }
      })
      .catch(err => console.log(err))
      .finally(setLoading(false))
  }

  function getSelect(dataCompartimento) {
    const uniqueSelectItens = [
      ...new Set(dataCompartimento.map(data => data.CompartimentoID)),
    ]
    return setSelect(uniqueSelectItens)
  }

  useEffect(() => {
    if (data.length) {
      const filteredData = data.filter(({ TanqueID }) =>
        TanqueID === tankID
      )
      setDataByLocal(filteredData)
      if (value) {
        onChange()
      }
      if (selectFirst && filteredData.length > 0) {
        const firstActive = filteredData.find(({ Ativo }) => Ativo)
        onChange(firstActive?.CompartimentoID);
        getDataCompartment && getDataCompartment(firstActive)
      }
    }
  }, [tankID])

  useEffect(() => {
    if (report) {
      getSelect(dataCompartimento)
    } else {
      loadData()
    }
  }, [
    value,
    CompartimentoID,
    dataCompartimento,
  ])

  return (
    <Select
      style={{ minWidth: 200 }}
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'compartment.select.placeholder' })}
      size={size}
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
        : dataByLocal.map(item => (
          <Option
            key={item.CompartimentoID}
            value={item.CompartimentoID}
            disabled={disableInactive && !item.Ativo}
            hidden={!showInactive && !item.Ativo}
          >
            {item.Descricao}
            {!item.Ativo ? ` (${formatMessage({ id: 'expressions.inativo' })})` : ''}
          </Option>
        ))}
    </Select>
  )
}

export default memo(SelectCompartment)

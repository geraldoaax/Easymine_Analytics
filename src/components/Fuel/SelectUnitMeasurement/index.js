import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage, getLocale } from 'umi'
import { getUnitMeasurement } from './services/api'
import styles from './index.less'

const { Option } = Select

function SelectUnitMeasurement({
  onChange,
  value,
  disabled,
  UnidadeMedidaID,
  report,
  dataUnidadeMedida,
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

    const result = await getUnitMeasurement()

    if (result && result.length) {
      result.sort((a, b) => (String(a.Descricao).toLowerCase()).localeCompare(String(b.Descricao).toLowerCase(), getLocale(), { numeric: true }))
      setData(result.filter(({ UnidadeMedidaID }) =>
        UnidadeMedidaID !== 0
      ))
    }
    setLoading(false)
  }

  function getSelect(dataUnidadeMedida) {
    const uniqueSelectItens = [
      ...new Set(dataUnidadeMedida.map(data => data.UnidadeMedidaID)),
    ]
    return setSelect(uniqueSelectItens)
  }

  useEffect(() => {
    if (report) {
      getSelect(dataUnidadeMedida)
    } else {
      loadData()
    }
  }, [
    value,
    UnidadeMedidaID,
    dataUnidadeMedida,
  ])

  return (
    <Select
      style={{ minWidth: 200 }}
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'unitMeasurement.select.placeholder' })}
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
      data-test-id="select-add-unit-measurement"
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
            key={item.UnidadeMedidaID}
            value={item.UnidadeMedidaID}
            disabled={disableInactive && !item.Ativo}
            hidden={!showInactive && !item.Ativo}
          >
            {item.Descricao}
          </Option>
        ))}
    </Select>
  )
}

export default memo(SelectUnitMeasurement)

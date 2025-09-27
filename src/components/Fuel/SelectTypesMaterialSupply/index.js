import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage, getLocale } from 'umi'
import { getMateriais } from './services/api'
import styles from './index.less'

const { Option } = Select

function SelectTypesMaterialSupply({
  onChange,
  value,
  disabled,
  MaterialTipoID,
  report,
  dataMaterialTipo,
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

    const result = await getMateriais()

    if (result && result.length) {
      result.sort((a, b) => (String(a.Descricao).toLowerCase()).localeCompare(String(b.Descricao).toLowerCase(), getLocale(), { numeric: true }))
      setData(result.filter(({ MaterialTipoID }) =>
        MaterialTipoID !== 0
      ))
    }
    setLoading(false)
  }

  function getSelect(dataMaterialTipo) {
    const uniqueSelectItens = [
      ...new Set(dataMaterialTipo.map(data => data.MaterialTipoID)),
    ]
    return setSelect(uniqueSelectItens)
  }

  useEffect(() => {
    if (report) {
      getSelect(dataMaterialTipo)
    } else {
      loadData()
    }
  }, [
    value,
    MaterialTipoID,
    dataMaterialTipo,
  ])

  return (
    <Select
      style={{ minWidth: 200 }}
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'materialTypesFuel.select.placeholder' })}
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
      data-test-id="select-add-material-type"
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
            key={item.MaterialTipoID}
            value={item.MaterialTipoID}
            disabled={disableInactive && !item.Ativo}
            hidden={!showInactive && !item.Ativo}
          >
            {item.Descricao}
          </Option>
        ))}
    </Select>
  )
}

export default memo(SelectTypesMaterialSupply)

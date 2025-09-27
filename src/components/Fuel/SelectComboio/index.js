import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage, getLocale } from 'umi'
import { getComboios } from './services/api'
import styles from './index.less'

const { Option } = Select

function SelectComboio({
  onChange,
  value,
  disabled,
  EquipamentoID,
  report,
  dataComboio,
  allowSelectAll = false,
  allowClear = false,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [select, setSelect] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)

    const result = await getComboios()

    if (result.length > 0) {
      result.sort((a, b) => (String(a.Descricao).toLowerCase()).localeCompare(String(b.Descricao).toLowerCase(), getLocale(), { numeric: true }))
      setData(result.filter(({ EquipamentoID, EquipamentoTipoID, Ativo }) => EquipamentoID !== 0 && Ativo === true && EquipamentoTipoID === 2))
    }

    setLoading(false)
  }

  function getSelect(dataComboio) {
    const uniqueSelectItens = [
      ...new Set(dataComboio.map(data => data.EquipamentoID)),
    ]
    return setSelect(uniqueSelectItens)
  }

  useEffect(() => {
    if (report) {
      getSelect(dataComboio)
    } else {
      loadData()
    }
  }, [
    value,
    EquipamentoID,
    dataComboio,
  ])

  return (
    <Select
      style={{ minWidth: 200 }}
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'comboio.select.placeholder' })}
      size="default"
      allowClear={allowClear}
      optionFilterProp="children"
      onChange={(value) => {
        onChange(value)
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
          <Option key={item.EquipamentoID} value={item.EquipamentoID}>
            {item.TagPrefixo + '-' + item.TagNumero}
          </Option>
        ))}
    </Select>
  )
}

export default memo(SelectComboio)

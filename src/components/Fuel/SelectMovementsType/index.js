import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage, getLocale } from 'umi'
import { getMovementsType } from './services/api'
import styles from './index.less'
import { StaticSelect } from '@/components/StaticSelect'

const { Option } = Select

function SelectMovementsType({
  onChange,
  value,
  disabled,
  readOnly,
  movimentacaoTipoID,
  report,
  dataMovimentacaoTipo,
  allowedIDs = [],
  allowSelectAll = false,
  allowClear = false,
  showInactive = false,
  disableInactive = true,
  placeholder = formatMessage({ id: 'entryMovements.select.type.movement' }),
  size = "default"
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [allData, setAllData] = useState([])
  const [select, setSelect] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)

    const result = await getMovementsType()

    if (result && _.isArray(result) && result.length) {
      result.sort((a, b) => (String(a.Descricao).toLowerCase()).localeCompare(String(b.Descricao).toLowerCase(), getLocale(), { numeric: true }))
      setAllData(result);
      removeNotAllowedIds(result);

      if (value && value != -1) {
        onChange && onChange(value, allData.find(({ MovimetacaoTipoID: id }) => id === value))
      }

    }
    setLoading(false)
  }

  function getSelect(dataMovimentacaoTipo) {
    const uniqueSelectItens = [
      ...new Set(dataMovimentacaoTipo.map(data => data.MovimetacaoTipoID)),
    ]
    return setSelect(uniqueSelectItens)
  }

  function getSelectedByValue(value) {
    if (value === -1 && allowSelectAll) {
      return formatMessage({ id: 'expressions.all' })
    }

    const item = _.find(allData, item => item.MovimetacaoTipoID === value)

    return item ? item.Descricao : ''
  }

  function removeNotAllowedIds(data) {
    setData(
      allowedIDs.length
        ? data.filter(({ MovimetacaoTipoID }) => {
          return allowedIDs.includes(MovimetacaoTipoID)
        })
        : data
    )
  }

  useEffect(() => {
    removeNotAllowedIds(allData)
  }, [allowedIDs])

  useEffect(() => {
    if (!data.length && value) {
      onChange && onChange()
    }
  }, [movimentacaoTipoID])

  useEffect(() => {
    if (report) {
      getSelect(dataMovimentacaoTipo)
    } else {
      loadData()
    }
  }, [
    value,
    movimentacaoTipoID,
    dataMovimentacaoTipo,
  ])

  return (
    readOnly
      ? <StaticSelect value={getSelectedByValue(value)} />
      : <Select
        style={{ minWidth: 200 }}
        className={styles.inputStyle}
        showSearch
        placeholder={placeholder}
        size={size}
        allowClear={allowClear}
        optionFilterProp="children"
        onChange={(value) => {
          onChange && onChange(value, allData.find(({ MovimetacaoTipoID: id }) => id === value))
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
        readOnly={readOnly}
        data-test-id="select-add-movimentacao-tipo"
      >
        {allowSelectAll && (
          <Option key={-1} value={-1} size={size}>
            {formatMessage({ id: 'expressions.all', })}
          </Option>
        )}
        {report
          ? select.map(item => (
            <Option key={item} value={item} size={size}>
              {item}
            </Option>
          ))
          : data.map(item => (
            <Option
              size={size}
              key={item.MovimetacaoTipoID}
              value={item.MovimetacaoTipoID}
              disabled={disableInactive && !item.Ativo}
              hidden={!showInactive && !item.Ativo}
            >
              {item.Descricao}
            </Option>
          ))}
      </Select>
  )
}

export default memo(SelectMovementsType)

import React, { memo, useEffect, useState } from 'react'
import { Select, Row, Col } from 'antd'
import { formatMessage, getLocale } from 'umi'
import { fetch } from './services/api'
import { StaticSelect } from '@/components/StaticSelect'
import styles from './index.less'

const { Option } = Select

function SelectOrigins({
  onChange,
  getDataSelected,
  value,
  disabled,
  readOnly,
  FrenteLocalID,
  report,
  dataOrigem,
  associacaoAreaID,
  notAllowedIds = [],
  allowSelectAll = false,
  allowClear = false,
  showMaterial = false,
  showArea = false,
  activeOnly,
  getByAreaID,
  getEstoque,
  clienteID,
  materialID,
  sideComponent = <></>,
  width,
  placeholder = formatMessage({ id: 'origin.select.placeholder' }),
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [allData, setAllData] = useState([])
  const [select, setSelect] = useState([])

  async function loadData() {
    setData([])
    setAllData([])
    setLoading(true)

    const result = await fetch({
      activeOnly,
      getByAreaID,
      getEstoque,
      clienteID,
      materialID,
    })
    if (result && _.isArray(result) && result.length) {
      result.sort((a, b) =>
        String(a.Descricao)
          .toLowerCase()
          .localeCompare(String(b.Descricao).toLowerCase(), getLocale(), {
            numeric: true,
          })
      )
      setAllData(result)
      removeNotAllowedIds(result)

      if (value && value != -1) {
        getDataSelected &&
          getDataSelected(
            result.find(({ FrenteLocalID }) => FrenteLocalID === value)
          )
        onChange && onChange(value)
      }
    }
    setLoading(false)
  }

  function getSelect(dataOrigem) {
    const uniqueSelectItens = [
      ...new Set(dataOrigem.map(data => data.FrenteLocalID)),
    ]
    return setSelect(uniqueSelectItens)
  }

  function getSelectedByValue(value) {
    if (value === -1 && allowSelectAll) {
      return formatMessage({ id: 'expressions.all' })
    }
    const item = _.find(allData, item => item.FrenteLocalID === value)

    return item?.Descricao ?? ''
  }

  function removeNotAllowedIds(data) {
    const ids = notAllowedIds.map(({ FrenteLocalID }) => FrenteLocalID)
    setData(
      notAllowedIds.length
        ? data.filter(({ FrenteLocalID, AssociacaoAreaID }) => {
            return (
              !ids.includes(FrenteLocalID) &&
              (associacaoAreaID
                ? AssociacaoAreaID === null ||
                  AssociacaoAreaID === associacaoAreaID
                : true)
            )
          })
        : data
    )
  }

  useEffect(() => {
    removeNotAllowedIds(allData)
  }, [notAllowedIds, associacaoAreaID])

  useEffect(() => {
    if (data.length) {
      if (value) {
        onChange && onChange()
      }
      getDataSelected &&
        getDataSelected(data.find(origem => origem.FrenteLocalID === value))
    }
  }, [FrenteLocalID])

  useEffect(() => {
    if (report) {
      getSelect(dataOrigem)
    } else {
      loadData()
    }
  }, [value, FrenteLocalID, dataOrigem, getByAreaID, clienteID, materialID])

  return readOnly ? (
    <StaticSelect
      dataTestId="select-add-origem"
      value={getSelectedByValue(value)}
    />
  ) : (
    <div className={styles.rowSelect} style={{ width }}>
      <Select
        style={{ minWidth: 200 }}
        className={styles.inputStyle}
        showSearch
        placeholder={placeholder}
        size="default"
        allowClear={allowClear}
        optionFilterProp="children"
        onChange={value => {
          onChange && onChange(value)
          getDataSelected &&
            getDataSelected(data.find(origem => origem.FrenteLocalID === value))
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
        data-test-id="select-add-origem"
      >
        {allowSelectAll && (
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
          : data.map(item => (
              <Option key={item.FrenteLocalID} value={item.FrenteLocalID}>
                {item.Descricao}
                {showArea ? ` - ${item.Area}` : ''}
                {showMaterial ? ` - ${item.Material}` : ''}
              </Option>
            ))}
      </Select>
      {sideComponent}
    </div>
  )
}

export default memo(SelectOrigins)

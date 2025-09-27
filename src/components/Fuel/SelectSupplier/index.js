import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage, getLocale } from 'umi'
import { getSuppliers } from './services/api'
import styles from './index.less'
import { StaticSelect } from '@/components/StaticSelect'

const { Option } = Select

function SelectSupplier({
  onChange,
  getDataSupplier,
  value,
  disabled,
  readOnly,
  supplierID,
  report,
  dataSupplier,
  origin = false,
  allowSelectAll = false,
  allowClear = false,
  showInactive = false,
  disableInactive = true,
  placeholder,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [allData, setAllData] = useState([])
  const [select, setSelect] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)

    const result = await getSuppliers()

    if (result && result.length) {
      result.sort((a, b) => (String(a.RazaoSocial).toLowerCase()).localeCompare(String(b.RazaoSocial).toLowerCase(), getLocale(), { numeric: true }))
      setAllData(result)
      const dataFiltered =
        result.filter(({ FornecedorID }) => {
          if (!origin) {
            return FornecedorID > 0;
          }
          return FornecedorID < 0
        })
      setData(dataFiltered)

      if (value && value !== null) {
        getDataSupplier && getDataSupplier(dataFiltered)
        onChange(value)
      }

    }
    setLoading(false)
  }

  function getSelect(dataSupplier) {
    const uniqueSelectItens = [
      ...new Set(dataSupplier.map(data => data.FornecedorID)),
    ]
    return setSelect(uniqueSelectItens)
  }

  function getSelectedByValue(value) {
    if (value === -1 && allowSelectAll) {
      return formatMessage({ id: 'expressions.all' })
    }

    const item = _.find(allData, item => item.FornecedorID === value)

    return item ? item.RazaoSocial : ''
  }

  useEffect(() => {
    const dataFiltered =
      allData.filter(({ FornecedorID }) => {
        if (!origin) {
          return FornecedorID > 0;
        }
        return FornecedorID < 0
      })
    setData(dataFiltered)
  }, [origin])

  useEffect(() => {
    if (data.length) {
      if (value) {
        onChange()
      }
      getDataSupplier && getDataSupplier(data.find(supplier => supplier.FornecedorID === value))
    }
  }, [supplierID])

  useEffect(() => {
    if (report) {
      getSelect(dataSupplier)
    } else {
      loadData()
    }
  }, [
    value,
    supplierID,
    dataSupplier,
  ])

  return (
    readOnly
      ? <StaticSelect value={getSelectedByValue(value)} />
      : <Select
        style={{ minWidth: 200 }}
        className={styles.inputStyle}
        showSearch
        placeholder={
          placeholder ?? formatMessage({
            id: origin ? 'select.origin' : 'select.supplier'
          })

        }
        size="default"
        allowClear={allowClear}
        optionFilterProp="children"
        onChange={(value) => {
          onChange(value)
          getDataSupplier && getDataSupplier(data.find(supplier => supplier.FornecedorID === value))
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
        data-test-id="select-add-supplier"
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
              key={item.FornecedorID}
              value={item.FornecedorID}
              disabled={disableInactive && !item.Ativo}
              hidden={!showInactive && !item.Ativo}
            >
              {item.RazaoSocial}
            </Option>
          ))}
      </Select>
  )
}

export default memo(SelectSupplier)

import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage, getLocale } from 'umi'
import { getTanks } from './services/api'
import styles from './index.less'

const { Option } = Select

function SelectTank({
  onChange,
  getDataTank = null,
  value,
  disabled,
  TanqueID,
  tanqueLocalID = -1,
  selectFirst = false,
  report,
  dataTanque,
  allowSelectAll = false,
  allowClear = false,
  showInactive = false,
  disableInactive = true,
  size = "default",
  dataTestId = "select-add-tank"
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [dataByLocal, setDataByLocal] = useState([])
  const [select, setSelect] = useState([])

  async function loadData() {
    setData([])
    setDataByLocal([])
    setLoading(true)
    await getTanks()
      .then(result => {
        if (result && result.length) {
          result.sort((a, b) => (String(a.Descricao).toLowerCase()).localeCompare(String(b.Descricao).toLowerCase(), getLocale(), { numeric: true }))
          setData(result.filter(({ TanqueID }) =>
            TanqueID !== 0))

          if (tanqueLocalID && tanqueLocalID != -1) {
            const filteredData = result.filter(({ TanqueLocalID }) =>
              TanqueLocalID === tanqueLocalID
            )
            setDataByLocal(filteredData)
          }

          if (value && value != -1) {
            getDataTank && getDataTank(result.find(({ TanqueID }) => TanqueID === value))
            onChange(value)
          }
        }
      })
      .catch(err => console.log(err))
      .finally(setLoading(false))
  }

  function getSelect(dataTanque) {
    const uniqueSelectItens = [
      ...new Set(dataTanque.map(data => data.TanqueID)),
    ]
    return setSelect(uniqueSelectItens)
  }

  useEffect(() => {
    if (data.length) {
      const filteredData = data.filter(({ TanqueLocalID }) =>
        TanqueLocalID === tanqueLocalID
      )
      setDataByLocal(filteredData)
      if (value) {
        onChange()
      }

      getDataTank && getDataTank(filteredData.find(tank => tank.TanqueID === value))

      if (selectFirst && filteredData.length > 0) {
        const firstActive = filteredData.find(({ Ativo }) => Ativo)
        onChange(firstActive?.TanqueID);
        getDataTank && getDataTank(firstActive)
      }
    }
  }, [tanqueLocalID])

  useEffect(() => {
    if (report) {
      getSelect(dataTanque)
    } else {
      loadData()
    }
  }, [
    value,
    TanqueID,
    dataTanque,
  ])

  return (
    <Select
      style={{ minWidth: 200 }}
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'tank.select.placeholder' })}
      size={size}
      allowClear={allowClear}
      optionFilterProp="children"
      onChange={(value) => {
        onChange(value)
        getDataTank && getDataTank(data.find(tank => tank.TanqueID === value))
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
            key={item.TanqueID}
            value={item.TanqueID}
            disabled={disableInactive && !item.Ativo}
            hidden={!showInactive && !item.Ativo}
          >
            {item.Descricao}
          </Option>
        ))}
    </Select>
  )
}

export default memo(SelectTank)

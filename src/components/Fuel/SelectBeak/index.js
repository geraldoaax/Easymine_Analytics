import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage, getLocale } from 'umi'
import { getBeaks } from './services/api'
import styles from './index.less'

const { Option } = Select

function SelectBeak({
  onChange,
  value,
  disabled,
  BicoID,
  compartmentID = -1,
  selectFirst = false,
  report,
  dataBico,
  getDataBeak,
  allowSelectAll = false,
  allowClear = false,
  showInactive = false,
  disableInactive = true,
  size = "default",
  placeholder = formatMessage({ id: 'beak.select.placeholder' }),
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [dataFull, setDataFull] = useState([])
  const [select, setSelect] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)
    await getBeaks()
      .then(result => {

        if (result && _.isArray(result) && result.length > 0) {
          result.sort((a, b) => (String(a.Descricao).toLowerCase()).localeCompare(String(b.Descricao).toLowerCase(), getLocale(), { numeric: true }))
          setDataFull(result)
          setData(
            compartmentID && compartmentID !== -1
              ? result.filter(({ CompartimentoID }) =>
                compartmentID === CompartimentoID
              )
              : result
          )

          if (value !== -1) {
            getDataBeak && getDataBeak(
              result.find(({ BicoID }) =>
                BicoID === value
              ))
          }
        }

      })
      .catch(err => console.log(err))
      .finally(setLoading(false))
  }

  useEffect(() => {
    if (dataFull.length) {
      const filteredData = dataFull.filter(({ CompartimentoID }) =>
        CompartimentoID === compartmentID
      )
      setData(filteredData)
      if (value) {
        onChange()
      }
      if (selectFirst && filteredData.length > 0) {
        onChange(filteredData[0].BicoID);
        getDataBeak && getDataBeak(filteredData[0])
      }
    }
  }, [compartmentID])

  function getSelect(dataBico) {
    const uniqueSelectItens = [
      ...new Set(dataBico.map(data => data.BicoID)),
    ]
    return setSelect(uniqueSelectItens)
  }

  useEffect(() => {
    if (report) {
      getSelect(dataBico)
    } else {
      loadData()
    }
  }, [
    value,
    BicoID,
    dataBico,
  ])

  return (
    <Select
      style={{ minWidth: 200 }}
      className={styles.inputStyle}
      showSearch
      placeholder={placeholder}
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
      data-test-id="select-beaks"
    >
      {report && (
        <Option key={'TODOS'} value={-1}>
          {formatMessage({ id: 'expressions.all', })}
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
            key={item.BicoID}
            value={item.BicoID}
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

export default memo(SelectBeak)

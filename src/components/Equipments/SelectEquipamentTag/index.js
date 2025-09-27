import { Select } from 'antd'
import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { fetchSelectEquipmentTag } from './services/api'
import styles from './index.less'
import { StaticSelect } from '@/components/StaticSelect'

const { Option } = Select

function SelectEquipamentTag({
  onChange,
  value,
  disabled,
  SetorID,
  EquipamentoTipoRastreamentoID,
  filterEquipmentClassificationID,
  filterEquipmentTypeID,
  externalData,
  allowClear = false,
  allowSelectAll = false,
  report,
  dataEquipment,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [select, setSelect] = useState([])

  function filterIsNotDefined(filter) {
    return [-1, null, undefined].includes(filter) ? true : false
  }

  async function loadData() {
    setData([])
    setLoading(true)

    const result = await fetchSelectEquipmentTag({
      SetorID,
      EquipamentoTipoRastreamentoID,
    })

    if (result && Array.isArray(result)) {
      const filteredResults = result.filter(
        item =>
          (filterIsNotDefined(filterEquipmentClassificationID) ||
            item.EquipamentoClassificacaoID ===
            filterEquipmentClassificationID) &&
          (filterIsNotDefined(filterEquipmentTypeID) ||
            item.EquipamentoTipoID === filterEquipmentTypeID)
      )
      setData(filteredResults || [])
    } else {
      setData([])
    }

    setLoading(false)
  }

  async function loadExternalData() {
    setData([])
    setLoading(true)

    const result = externalData

    setData(result || [])
    setLoading(false)
  }

  function getSelect(dataEquipment) {
    const uniqueSelectItens = [
      ...new Set(dataEquipment.map(data => data.Equipamento)),
    ]
    return setSelect(uniqueSelectItens)
  }

  function renderOptions(data) {
    return _.uniqBy(data, 'EquipamentoID')
      .sort((a, b) => {
        const comparePre = a.TagPrefixo.localeCompare(b.TagPrefixo)
        const compareNum = Number(a.TagNumero) - Number(b.TagNumero)
        return comparePre !== 0 ? comparePre : compareNum
      })
      .map(item => (
        <Option key={item.EquipamentoID} value={item.EquipamentoID}>
          {`${item.TagPrefixo}-${item.TagNumero}`}
        </Option>
      ))
  }

  function getSelectedByValue(value) {
    if (value === -1 && allowSelectAll) {
      return formatMessage({ id: 'expressions.all' })
    }

    const item = _.find(data, item => Number(item.EquipamentoID) === Number(value))

    console.log('item', item, data)

    return item ? `${item.TagPrefixo}-${item.TagNumero}` : ''
  }

  useEffect(() => {
    if (report) {
      getSelect(dataEquipment)
    } else {
      _.isArray(externalData) ? loadExternalData() : loadData()
    }
  }, [
    value,
    SetorID,
    EquipamentoTipoRastreamentoID,
    dataEquipment,
    externalData,
    filterEquipmentClassificationID,
    filterEquipmentTypeID,
  ])

  return (
    <>
      {disabled ? (
        <StaticSelect value={getSelectedByValue(value)} />
      ) : (
        <Select
          className="inputStyle"
          showSearch
          placeholder={formatMessage({ id: 'equipment.tag.placeholder' })}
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
          allowClear={allowClear}
          typeOfSelect={value => typeOfSelect(value)}
          style={{ minWidth: 220 }}
          {...rest}
        >
          {(allowSelectAll || report) && (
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
            : data
              ? renderOptions(data)
              : null}
        </Select>
      )}
    </>
  )
}

export default memo(SelectEquipamentTag)

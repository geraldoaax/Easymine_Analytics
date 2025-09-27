import { Select } from 'antd'
import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { fetchSelectEquipmentTag } from './services/api'
import styles from './index.less'
import { StaticSelect } from '@/components/StaticSelect'

const { Option } = Select

function SelectEquipamentTagEx({
  onChange,
  value,
  disabled,
  SetorID,
  EquipamentoTipoRastreamentoID,
  EquipamentoClassificacaoID,
  allowClear = false,
  allowSelectAll = false,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)

    try {
      const result = await fetchSelectEquipmentTag({
        SetorID,
        EquipamentoTipoRastreamentoID,
        EquipamentoClassificacaoID,
      })

      setData(result || [])

    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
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

  function getSelectedByValue({ EquipamentoID: value }) {
    if (value === -1 && allowSelectAll) {
      return formatMessage({ id: 'expressions.all' })
    }

    const item = _.find(data, item => item.EquipamentoID === value)

    return item ? `${item.TagPrefixo}-${item.TagNumero}` : ''
  }

  function handleChange(value) {
    onChange && onChange(data.find(item => item.EquipamentoID === value))
  }

  useEffect(() => {
    loadData().catch(console.error)
  }, [
    value,
    SetorID,
    EquipamentoTipoRastreamentoID,
    EquipamentoClassificacaoID,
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
          onChange={handleChange}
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
          {(allowSelectAll) && (
            <Option key={-1} value={-1}>
              {formatMessage({ id: 'expressions.all' })}
            </Option>
          )}
          {renderOptions(data)}
        </Select>
      )}
    </>
  )
}

export default memo(SelectEquipamentTagEx)

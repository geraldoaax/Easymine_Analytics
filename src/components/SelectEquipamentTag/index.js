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
  externalData,
  allowClear = false,
  allowSelectAll = false,
  report,
  dataEquipment,
  autoSelect,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [select, setSelect] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)

    try {
      const response = await fetchSelectEquipmentTag({
        SetorID,
        EquipamentoTipoRastreamentoID,
      })

      if (!Array.isArray(response)) return setLoading(false)

      const result = response.filter(item => {
        return (
          (item.EquipamentoTipoID === 7 ||
            item.EquipamentoTipoID === 9 ||
            item.EquipamentoTipoID === 25) &&
          (item.EquipamentoClassificacaoID === 22 ||
            item.EquipamentoClassificacaoID === 21)
        )
      })

      setData(result || [])

      if (result.length > 0) {
        if (result.length > 0) {
          if (autoSelect && !value) {
            const select = _.first(result)

            return onChange(select?.EquipamentoID)
          }
        }


      } else {
        // const select = _.first(result)
        return onChange(null)
      }

    } catch (error) {
      console.error('error', error)
    }
    finally {
      setLoading(false)
    }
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
      return 'TODOS'
    }

    const item = _.find(data, item => item.EquipamentoID === value)

    return item ? `${item.TagPrefixo}-${item.TagNumero}` : ''
  }

  useEffect(() => {
    if (report) {
      getSelect(dataEquipment)
    } else {
      _.isArray(externalData) ? loadExternalData() : loadData()
    }
  }, [SetorID, EquipamentoTipoRastreamentoID, dataEquipment, report])

  return (
    <>
      {disabled ? (
        <StaticSelect value={getSelectedByValue(value)} />
      ) : (
        <Select
          className={styles.inputStyle}
          showSearch
          placeholder={formatMessage({ id: 'equipment.tag.placeholder' })}
          optionFilterProp="children"
          onChange={id => {
            onChange && onChange(id)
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
          allowClear={allowClear}
          typeOfSelect={value => typeOfSelect(value)}
          style={{ minWidth: 220 }}
          {...rest}
        >
          {(allowSelectAll || report) && (
            <Option key={-1} value={-1}>
              TODOS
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

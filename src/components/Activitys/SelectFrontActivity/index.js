import React, { memo, useEffect, useState, useRef } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { fetch } from './services/api'
import { formatMessage } from 'umi'
import { StaticSelect } from '@/components/StaticSelect'

const { Option } = Select

function SelectFrontActivity({
  onChange,
  OnLenght,
  value,
  disabled,
  CentroCustoClassificacaoID,
  OrigemID,
  DestinoID,
  ControlActivityAdd,
  SectorID,
  EquipamentoCargaID,
  allowSelectAll = false,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)

    const result = await fetch({
      setorId: -10,
      CentroCustoClassificacaoID,
      OrigemID,
      DestinoID,
      EquipamentoCargaID,
    })

    if (result.length > 0) {
      const sortedResult = result.sort((a, b) =>
        a.Descricao.localeCompare(b.Descricao)
      )
      setData(sortedResult)
      OnLenght && OnLenght(result?.length)
    } else {
      setData([])
      OnLenght && OnLenght(0)
    }
    setLoading(false)
  }

  const getSelectedByValue = value => {
    if (value === -1 && allowSelectAll) {
      return formatMessage({ id: 'expressions.all.female' })
    }

    const item = data.find(item => item.FrenteID === value)
    return item ? item.Descricao : ''
  }

  useEffect(() => {
    loadData()
  }, [
    OrigemID,
    DestinoID,
    CentroCustoClassificacaoID,
    SectorID,
    EquipamentoCargaID,
  ])

  useEffect(() => {
    if (ControlActivityAdd === true) {
      loadData()
    }
  }, [ControlActivityAdd])

  if (disabled) return <StaticSelect value={getSelectedByValue(value)} />

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'activity.placeholder.frontactivity' })}
      size="default"
      optionFilterProp="children"
      onChange={id => {
        onChange(id, data)
      }}
      filterOption={(input, option) =>
        option.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value}
      disabled={disabled}
      allowClear={true}
    >
      {allowSelectAll && (
        <Option key={-1} value={-1}>
          {formatMessage({ id: 'expressions.all.female' })}
        </Option>
      )}
      {_.uniqBy(data).map(item => (
        <Option
          key={item.FrenteID}
          value={item.FrenteID}
          style={{
            color: item?.FrenteSituacaoID ? '#03ff7d' : '', // Altera a cor do texto quando selecionado
          }}
        >
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectFrontActivity)

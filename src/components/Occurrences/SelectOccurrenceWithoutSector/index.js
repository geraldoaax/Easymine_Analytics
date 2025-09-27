import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { StaticSelect } from '@/components/StaticSelect'
import styles from './index.less'
// import { formatMessage } from 'umi';
import { fetchOccurrencesWithoutSector } from './services/api'
import { isNaNumber } from '@/utils/mathUtils'

const { Option } = Select

function SelectOccurrenceWithoutSector({
  onChange,
  value,
  disabled,
  equipmentTypeID,
  sectorID,
  allowClear,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const allowSelectAll = false

  async function loadData() {
    setData([])

    if (isNaNumber(equipmentTypeID)) return
    if (isNaNumber(sectorID)) return

    setLoading(true)

    try {
      const result = await fetchOccurrencesWithoutSector({
        equipmentTypeID,
        sectorID,
      })

      if (_.isArray(result) && result.length > 0) {
        setData(result.sort((a, b) => a.Descricao.localeCompare(b.Descricao)))
      }
    } catch (error) {
      console.log('SelectOccurrenceByEquipmentType.error', error)
    } finally {
      setLoading(false)
    }
  }

  function getSelectedByValue(value) {
    if (value === -1 && allowSelectAll) {
      return 'TODOS'
    }

    const item = _.find(data, item => item.OcorrenciaID === value)

    return item ? `${item.Descricao}` : ''
  }

  useEffect(() => {
    loadData()
  }, [value, equipmentTypeID])

  if (disabled) return <StaticSelect value={getSelectedByValue(value)} />

  return (
    <Select
      showSearch
      className={styles.inputStyle}
      // placeholder={formatMessage({ id: 'occurrence.sector.select' })}
      size="default"
      optionFilterProp="children"
      onChange={onChange}
      filterOption={(input, option) =>
        option.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value === null ? undefined : value}
      disabled={disabled}
      allowClear={allowClear}
    >
      {data.map(item => (
        <Option key={item.OcorrenciaID} value={item.OcorrenciaID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectOccurrenceWithoutSector)

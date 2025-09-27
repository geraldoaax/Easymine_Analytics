import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { StaticSelect } from '@/components/StaticSelect'
import styles from './index.less'
// import { formatMessage } from 'umi';
import {
  fetchOccurrences,
  fetchOccurrencesByEquipmentType,
} from './services/api'
import { isNaNumber } from '@/utils/mathUtils'

const { Option } = Select

function SelectOccurrenceByEquipmentType({
  onChange,
  value,
  disabled,
  equipmentTypeID,
  placeholder,
  allowClear,
  returnObject,
  onFilter
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const allowSelectAll = false

  function handleChange(value) {
    if (returnObject) {
      const item = _.find(data, item => item.OcorrenciaID === value)
      return onChange && onChange(item)
    }
    onChange && onChange(value)
  }

  async function loadData() {
    setData([])



    if (isNaNumber(equipmentTypeID)) return

    setLoading(true)

    try {

      console.log('SelectOccurrenceByEquipmentType.equipmentTypeID', equipmentTypeID)

      const result = await fetchOccurrencesByEquipmentType({ equipmentTypeID })

      if (_.isArray(result) && result.length > 0) {

        const items = result.sort((a, b) => a.Descricao.localeCompare(b.Descricao))
        const filteredItems = onFilter ? items.filter(onFilter) : items

        if (Array.isArray(filteredItems))
          setData(filteredItems)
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
      placeholder={placeholder}
      size="default"
      optionFilterProp="children"
      onChange={handleChange}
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

export default memo(SelectOccurrenceByEquipmentType)

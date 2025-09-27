import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
// import { formatMessage } from 'umi';
import { fetchOccurrences } from './services/api'

const { Option } = Select

function SelectOccurrenceSector({
  onChange,
  value,
  disabled,
  descricao,
  equipmentTypeID,
  equipmentID,
  sectorID,
  allowClear,
  allowSelectAll,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])

    if (isNaN(equipmentTypeID) && isNaN(equipmentID)) return
    setLoading(true)

    const result = await fetchOccurrences({
      equipmentTypeID,
      equipmentID,
      sectorID,
    })

    if (result.length > 0) {
      setData(result)
    }

    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [value, equipmentTypeID, equipmentID, sectorID])

  return (
    <Select
      showSearch
      className={styles.inputStyle}
      placeholder={descricao}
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
      value={value}
      disabled={disabled}
      allowClear={allowClear}
    >
      {allowSelectAll && (
        <Option key={-1} value={-1}>
          TODOS
        </Option>
      )}
      {data.map(item => (
        <Option key={item.OcorrenciaID} value={item.OcorrenciaID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectOccurrenceSector)

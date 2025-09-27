import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
// import { formatMessage } from 'umi';
import { fetchOccurrences } from './services/api'
import { isNaNumber } from '@/utils/mathUtils'

const { Option } = Select

function SelectChangeOccurrenceTypeMove({
  onChange,
  value,
  disabled,
  descricao,
  equipmentTypeID,
  placeholder,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])

    if (isNaNumber(equipmentTypeID)) return
    setLoading(true)

    console.log('SelectChangeOccurrenceTypeMove.equipmentTypeID', equipmentTypeID)

    const result = await fetchOccurrences({ equipmentTypeID })

    if (result.length > 0) {
      setData(result)
    }

    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [value, equipmentTypeID])

  return (
    <Select
      showSearch
      className={styles.inputStyle}
      placeholder={placeholder}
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
      allowClear={true}
    >
      {data.map(item => (
        <Option key={item.OcorrenciaID} value={item.OcorrenciaID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectChangeOccurrenceTypeMove)

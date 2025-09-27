import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { fetchSelect } from './services/api'
import { StaticSelect } from '@/components/StaticSelect'

const { Option } = Select

function SelectMaintenanceConformities({
  onChange,
  value = null,
  CheckListID = null,
  disabled = false,
  allowClear = false,
  allowSelectAll = false,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])

    setLoading(true)
    try {
      const result = await fetchSelect({ CheckListID })
      if (result?.length > 0) {
        setData(result)
      }
    } catch (error) {
      console.log('SelectMaintenanceConformities.error', error)
    } finally {
      setLoading(false)
    }
  }

  function getSelectedByValue(value) {
    if (value === -1 && allowSelectAll) {
      return 'TODAS'
    }

    return _.get(
      _.find(data, item => item.CheckListConformidadeID === value),
      'Descricao',
      ''
    )
  }

  useEffect(() => {
    loadData()
  }, [value])

  return (
    <>
      {disabled ? (
        <StaticSelect value={getSelectedByValue(value)} />
      ) : (
        <Select
          className={styles.inputStyle}
          showSearch
          size="default"
          style={{ minWidth: 250 }}
          optionFilterProp="children"
          onChange={onChange}
          filterOption={(input, option) =>
            option.props.children
              .toString()
              .toLowerCase()
              .indexOf(input.toString().toLowerCase()) >= 0
          }
          loading={loading}
          disabled={disabled || !data.length}
          allowClear={allowClear}
          value={value}
        >
          {allowSelectAll && (
            <Option key={-1} value={-1}>
              TODAS
            </Option>
          )}
          {data.map(item => (
            <Option
              key={item.CheckListConformidadeID}
              value={item.CheckListConformidadeID}
            >
              {item.Descricao}
            </Option>
          ))}
        </Select>
      )}
    </>
  )
}

export default memo(SelectMaintenanceConformities)

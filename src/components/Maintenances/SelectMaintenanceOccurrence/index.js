import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import { fetchSelect } from './services/api'

const { Option } = Select

function SelectMaintenanceOccurrence({
  onChange,
  equipmentId = null,
  maintenanceType = null,
  allowSelectAll,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])
    if (maintenanceType && equipmentId) {
      setLoading(true)
      const result = await fetchSelect({
        maintenanceType,
        equipmentId,
      })
      if (result.length > 0) {
        setData(result)
      }
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [equipmentId, maintenanceType])

  return (
    <>
      <Select
        showSearch
        disabled={!maintenanceType || !equipmentId || loading}
        size="large"
        style={{ minWidth: 300 }}
        placeholder={formatMessage({ id: 'occurrence.Descrition' })}
        optionFilterProp="children"
        onChange={onChange}
        filterOption={(input, option) =>
          option.props.children
            .toString()
            .toLowerCase()
            .indexOf(input.toString().toLowerCase()) >= 0
        }
        loading={loading}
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
    </>
  )
}

export default memo(SelectMaintenanceOccurrence)

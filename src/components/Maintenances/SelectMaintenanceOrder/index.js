import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import { fetchSelect } from './services/api'

const { Option } = Select

function SelectMaintenanceOrder({
  onChange,
  value,
  reload,
  allowClear,
  EquipamentoID = null,
  idCategoriasTempo = null,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])

    if (EquipamentoID && idCategoriasTempo) {
      setLoading(true)
      const result = await fetchSelect({ EquipamentoID, idCategoriasTempo })

      if (_.isArray(result) && result.length > 0) {
        if (result.length === 1 && onChange) {
          onChange(_.get(_.first(result), 'OrdemManutencaoID'))
        }

        if (
          !result.find(({ OrdemManutencaoID }) => value == OrdemManutencaoID)
        ) {
          onChange(null)
        }

        setData(result)
      } else {
        if (value !== null && onChange) onChange(null)
      }
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [EquipamentoID, idCategoriasTempo, reload])

  return (
    <>
      <Select
        showSearch
        size="large"
        style={{ minWidth: 200, width: '90%' }}
        placeholder={formatMessage({ id: 'maintenance.select.Order' })}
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
        allowClear={allowClear}
      >
        {data.map(item => (
          <Option key={item.OrdemManutencaoID} value={item.OrdemManutencaoID}>
            {item.NumeroOrdem}
          </Option>
        ))}
      </Select>
    </>
  )
}

export default memo(SelectMaintenanceOrder)

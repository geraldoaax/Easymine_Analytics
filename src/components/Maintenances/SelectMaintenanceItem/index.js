import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import { fetchSelect } from './services/api'
import { isNumber } from '@/utils/mathUtils'

const { Option } = Select

function SelectMaintenanceItem({
  onChange,
  onChangeObsObrigatoria,
  value,
  EquipamentoModeloID = null,
  ClasseFalhaID = null,
  allowClear = false,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])
    if (EquipamentoModeloID && ClasseFalhaID) {
      setLoading(true)
      const result = await fetchSelect({ EquipamentoModeloID, ClasseFalhaID })
      if (_.isArray(result) && result.length > 0) {
        setData(result)
      }
      setLoading(false)
    }
  }

  const handleChange = ManutencaoItenID => {
    typeof onChange === 'function' && onChange(ManutencaoItenID)

    const obsObrigatoria = _.get(
      _.first(_.filter(data, { ManutencaoItenID: parseInt(ManutencaoItenID) })),
      'ObsObrigatoria',
      false
    )
    typeof onChangeObsObrigatoria === 'function' &&
      onChangeObsObrigatoria(obsObrigatoria)
  }

  useEffect(() => {
    loadData()
  }, [EquipamentoModeloID, ClasseFalhaID])

  return (
    <>
      <Select
        showSearch
        size="large"
        style={{ minWidth: 300 }}
        placeholder={formatMessage({
          id: 'maintenance.placeholder.Maintenanceitem',
        })}
        optionFilterProp="children"
        onChange={handleChange}
        filterOption={(input, option) =>
          option.props.children
            .toString()
            .toLowerCase()
            .indexOf(input.toString().toLowerCase()) >= 0
        }
        loading={loading}
        allowClear={allowClear}
        value={value}
      >
        {data.map(item => (
          <Option key={item.ManutencaoItenID}> {item.Descricao} </Option>
        ))}
      </Select>
    </>
  )
}

export default memo(SelectMaintenanceItem)

import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import { fetchSelectEquipmentTagNoInMaintenance } from './services/api'
import _ from 'lodash'

const { Option } = Select

function SelectEquipamentTagNoMaintenance({
  onChange,
  value,
  disabled,
  EquipamentoProprietarioID,
  SectorID,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)

    const result = await fetchSelectEquipmentTagNoInMaintenance({
      EquipamentoProprietarioID,
      SectorID,
    })

    if (_.isArray(result)) {
      if (!result.find(({ EquipamentoID }) => EquipamentoID === value)) {
        onChange && onChange(null)
      }

      setData(result || [])
    }

    setLoading(false)
  }

  useEffect(() => {
    loadData()
    console.log('EquipamentoProprietarioID,SectorID', {
      value,
      EquipamentoProprietarioID,
      SectorID,
    })
  }, [value, EquipamentoProprietarioID, SectorID])

  return (
    <Select
      showSearch
      size="large"
      style={{ width: 300 }}
      placeholder={formatMessage({ id: 'equipment.tag.placeholder' })}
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
      disabled={disabled}
    >
      {data.map(item => (
        <Option key={item.EquipamentoID} value={item.EquipamentoID}>
          {`${item.TagPrefixo}-${item.TagNumero}`}{' '}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectEquipamentTagNoMaintenance)

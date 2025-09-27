import React, { memo, useEffect, useState } from 'react'
import _ from 'lodash'
import { Select } from 'antd'
import styles from './index.less'
// import { formatMessage } from 'umi';
import { fetchEquipmentOccurrence } from './services/api'

const { Option } = Select

function SelectOperationOccurrence({
  onChange,
  EquipamentoID,
  SetorID,
  value,
  disabled,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])

    setLoading(true)
    try {
      const result = await fetchEquipmentOccurrence({
        equipmentId: EquipamentoID,
      sectorId: SetorID,
    })

      if (_.isArray(result) && result.length > 0) {
        setData(result)
      }
    } catch (error) {
      console.log('SelectOperationOccurrence error', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (_.isNumber(EquipamentoID)) {
      loadData()
    }
  }, [EquipamentoID,SetorID])

  return (
    <Select
      className="inputStyle"
      showSearch
      size="default"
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
        <Option key={item.OcorrenciaID} value={item.OcorrenciaID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectOperationOccurrence)

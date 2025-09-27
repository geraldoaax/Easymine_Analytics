import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'
import { useSelector } from 'dva'

const { Option } = Select

function EquipmentsRealtime({ onChange, value, disabled }) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  const realtimeData = useSelector(state => state.socket.equipmentsRealtime)

  async function loadData() {
    setData([])
    setLoading(true)

    console.log('realtimedata')

    const result = realtimeData

    setData(result || [])
    setLoading(false)
  }

  function SortByTag(data) {
    if (!_.isArray(data) || _.isEmpty(data)) return []

    return _.uniqBy(data, 'EquipamentoID').sort((a, b) => {
      const comparePre = a.TagPrefixo.localeCompare(b.TagPrefixo)
      const compareNum = Number(a.TagNumero) - Number(b.TagNumero)
      return comparePre !== 0 ? comparePre : compareNum
    })
  }

  useEffect(() => {
    loadData(realtimeData)
  }, [value])

  return (
    <Select
      className={styles.inputStyle}
      showSearch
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
      {data
        ? SortByTag(data).map(item => (
            <Option key={item.EquipamentoID} value={item.EquipamentoID}>
              {`${item.TagPrefixo}-${item.TagNumero}`}
            </Option>
          ))
        : null}
    </Select>
  )
}

export default memo(EquipmentsRealtime)

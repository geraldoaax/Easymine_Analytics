/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { formatMessage } from 'umi';
import { fetch, listEquipmentsFront } from './services/api'

const { Option } = Select

function SelectActivitySituation({
  onChange,
  value,
  disabled,
  sectorId,
  allowSelectAll = false,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])

    setLoading(true)

    const result = await fetch({ sectorId: sectorId || -1 })
    // let resultEquipmentsFront = []

    // if (frontID) {
    //   resultEquipmentsFront = await listEquipmentsFront({ frontID,  })
    // }

    if (result.length > 0) {
      setData(result)
    }
    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [value, sectorId])

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({
        id: 'activity.placeholder.selectActivitySituation',
      })}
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
      // allowClear={true}
    >
      {allowSelectAll && (
        <Option key={-1} value={-1}>
          TODAS
        </Option>
      )}
      {data.map(item => (
        <Option key={item.FrenteSituacaoID} value={item.FrenteSituacaoID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectActivitySituation)

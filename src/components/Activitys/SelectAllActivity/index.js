import { notification, Select } from 'antd'
import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'
// import { formatMessage } from 'umi';
import { fetchActivities } from './services/api'
import moment from 'moment'
import { StaticSelect } from '@/components/StaticSelect'
import { openNotificationWithIcon } from '@/utils/notifications'

const { Option } = Select

function SelectAllActivity({
  onChange,
  value,
  disabled,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])


  async function loadData() {
    setData([])
    setLoading(true)
    try {
      const result = await fetchActivities({ datetime })

      if (_.isArray(result) && result.length > 0) {
        if (result.length > 0) {
          setData(result)
        }
      }
      const response = await fetchActivities()
      setData(response.data)
    } catch (error) {
      openNotificationWithIcon('error', 'Erro ao carregar atividades', error.message)
    }

    setLoading(false)
  }


  function getSelectedByValue(value) {
    if (value === -1 && allowSelectAll) {
      return formatMessage({ id: 'expressions.all' })
    }

    const item = _.find(data, item => item.FrenteID === value)

    return item ? `${item.Descricao}` : ''
  }

  useEffect(() => {
    loadData()
  }, [value])

  if (disabled) return <StaticSelect value={getSelectedByValue(value)} />

  return (
    <Select
      style={{ minWidth: 200 }}
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'activity.placeholder.frontactivity' })}
      size="default"
      optionFilterProp="children"
      onChange={(id, option) => {
        onChange && onChange(id, option.children, data)
      }}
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
        <Option key={item.FrenteID} value={item.FrenteID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectAllActivity)

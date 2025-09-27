import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { useSelector } from 'dva'
import { Select, notification, message } from 'antd'
import styles from './index.less'
// import { formatMessage } from 'umi';
import { fetchTurns } from './services/api'

const { Option } = Select

function SelectTurns({
  onChange,
  value,
  disabled,
  initialValue,
  initialDate,
  finalDate,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const openNotificationWithIcon = (
    type,
    returnMenssage,
    returnDescription
  ) => {
    notification[type]({
      message: returnMenssage,
      description: returnDescription,
    })
  }

  async function loadData() {
    setData([])
    setLoading(true)

    const result = await fetchTurns({ initialDate, finalDate })
    if (result.length > 0) {
      setData(result)
    } else {
      openNotificationWithIcon(
        'error',
        formatMessage({ id: 'turns.not.found' }),
        ''
      )
    }
    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [value, initialDate, finalDate])

  return (
    <Select
      defaultValue={initialValue}
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'turn.select' })}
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
      <Option key={-1} value={-1}>
        TODOS
      </Option>
      {data.map(item => (
        <Option key={item.IDTurno} value={item.IDTurno}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectTurns)

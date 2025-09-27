import { CompassOutlined } from '@ant-design/icons'
import { notification, Select } from 'antd'
import { useSelector } from 'dva'
import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'
import { fetchUserId } from './services/api'

const { Option } = Select

function SelectUser({ onChange, value, disabled, initialValue, autoSelect, allowSelectAll = false }) {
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
    const result = await fetchUserId()

    if (Array.isArray(result) && result.length > 0) {
      setData(result)
      if (autoSelect && !value) {
        const select = _.first(result)

        return onChange(select?.UsuarioID)
      }
    }
    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [value])

  return (
    <Select
      style={{ minWidth: 200 }}
      defaultValue={initialValue}
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'user.placeholder' })}
      size="default"
      optionFilterProp="children"
      onChange={id => {
        onChange && onChange(id)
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
    // allowClear={true}
    >
      {
        allowSelectAll
          ? <Option key={-1} value={-1}>
            {formatMessage({ id: 'expressions.all' })}
          </Option>
          : <></>
      }
      {data.map(item => (
        <Option key={item.UsuarioID} value={item.UsuarioID}>
          {item.Nome}
        </Option>
      ))}
    </Select>
  )
}

export default SelectUser

import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import { fetch } from './services/api'
import styles from './index.less'

const { Option } = Select

function SelectUserOperator({ onChange, value, disabled, allowClear }) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])

    setLoading(true)
    const result = await fetch()
    setData(result)
    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [])

  return (
    <>
      <Select
        className={styles.inputStyle}
        style={{ minWidth: 200 }}
        showSearch
        size="default"
        placeholder={formatMessage({ id: 'user.placeholder' })}
        optionFilterProp="children"
        onChange={onChange}
        filterOption={(input, option) =>
          option.props.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
        }
        value={value}
        loading={loading}
        disabled={disabled}
        allowClear={allowClear}
      >
        {data.map(item => (
          <Option
            key={item.UsuarioID}
            value={item.UsuarioID}
          >{`${item.Nome}`}</Option>
        ))}
      </Select>
    </>
  )
}

export default memo(SelectUserOperator)

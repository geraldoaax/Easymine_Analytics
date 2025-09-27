/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { memo, useEffect, useState } from 'react'
import { Select, Typography } from 'antd'
import styles from './index.less'
import { formatMessage } from 'umi'
import { fetch } from './services/api'

const { Option } = Select
const { Text } = Typography

function SelectActivityProduction({
  onChange,
  value,
  disabled,
  sectorId,
  allowSelectAll = false,
  allowClear = false,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  const checkExist = ID => {
    return (
      (_.isArray(data) && data.find(item => item[ID] === value)) ||
      (allowSelectAll && value === -1)
    )
  }

  async function loadData() {
    if (checkExist('FrenteID')) {
      return setData(data)
    }

    setData([])

    setLoading(true)

    const result = await fetch({
      sectorID: sectorId || -1,
    })

    if (result.length > 0) {
      console.log(result)
      setData(result)
    }
    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [value, sectorId])
  console.log('value', value)
  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'activity.placeholder.title' })}
      size="default"
      optionFilterProp="children"
      onChange={v => {
        console.log('onChange', v)
        onChange(v)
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
      allowClear={allowClear}
    >
      {allowSelectAll && (
        <Option key={-1} value={-1}>
          TODAS
        </Option>
      )}
      {data.map(item => (
        <Option key={item.FrenteID} value={item.FrenteID}>
          <Text
            style={{
              fontSize: 16,
              color: value === item.FrenteID ? '#f9f6f9' : '#BBB',
            }}
          >
            {item.Description}
          </Text>
          <Text
            style={{
              fontSize: 16,
              color: value === item.FrenteID ? '#f9f6f9' : '#00a854',
            }}
          >
            {' ('}
            {item.Code}
            {') '}
          </Text>
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectActivityProduction)

import { notification, Select } from 'antd'
import { useSelector } from 'dva'
import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { fetchJustify } from './services/api'
import styles from './index.less'

const { Option } = Select

function SelectJustify({
  onChange,
  value,
  disabled,
  initialValue,
  autoSelect,
  valuesFilter,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [select, setSelect] = useState([])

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
    const result = await fetchJustify()
    if (result.length > 0) {
      const filteredData = result.filter(item =>
        valuesFilter.includes(item.ControleHorasJustificativaID)
      )
      setData(filteredData)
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
      placeholder={formatMessage({ id: 'production.select.justify' })}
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
      value={value}
      disabled={disabled}
      // allowClear={true}
    >
      {data.map(item => (
        <Option
          key={item.ControleHorasJustificativaID}
          value={item.ControleHorasJustificativasID}
        >
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectJustify)

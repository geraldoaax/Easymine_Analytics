import { Select } from 'antd'
import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'
import { fetchSelectAreaSecurity } from './services/api'

const { Option } = Select

function SelectAreaSecurity({
  onChange,
  value,
  disabled,
  SetorID,
  report,
  dataArea,
  AreaID,
  ...rest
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

    const result = await fetchSelectAreaSecurity({
      SetorID,
    })

    setData(result || [])
    setLoading(false)
  }

  useEffect(() => {
    if (report) {
      getSelect(dataArea)
    } else {
      loadData()
    }
  }, [value, SetorID, AreaID, dataArea])

  function getSelect(dataArea) {
    const uniqueSelectItens = [...new Set(dataArea.map(data => data.Area))]
    return setSelect(uniqueSelectItens)
  }

  return (
    <Select
      style={{ width: 200 }}
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'SecurityArea.select.title' })}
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
      typeOfSelect={value => typeOfSelect(value)}
      {...rest}
    >
      {report && (
        <Option key={'TODAS'} value={-1}>
          TODAS
        </Option>
      )}
      {report
        ? select.map(item => (
            <Option key={item} value={item}>
              {item}
            </Option>
          ))
        : data.map(item => (
            <Option key={item.AreaID} value={item.AreaID}>
              {item.Descricao}
            </Option>
          ))}
    </Select>
  )
}

export default memo(SelectAreaSecurity)

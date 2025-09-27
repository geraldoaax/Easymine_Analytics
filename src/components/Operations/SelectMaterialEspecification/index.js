import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { formatMessage } from 'umi'
import { fetchMaterialSpecification } from './services/api'
import { StaticSelect } from '@/components/StaticSelect'

const { Option } = Select

export function SelectMaterialEspecification({ onChange, value, disabled }) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {

    try {
      setLoading(true)
      const result = await fetchMaterialSpecification()

      if (Array.isArray(result)) {
        setData(result)
      }
      else {
        setData([])
      }
    } catch (error) {
      console.error(error)
      setData([])
    }
    finally {
      setLoading(false)
    }

  }

  function getSelectedByValue(value) {

    const item = _.find(data, item => item.IDMaterial === value)

    return _.get(item, 'Descricao', '')
  }


  useEffect(() => {
    loadData()
  }, [value])


  if (disabled) return <StaticSelect value={getSelectedByValue(value)} />

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      size="default"
      optionFilterProp="children"
      onChange={onChange}
      placeholder={formatMessage({
        id: 'materialSpecification.placeholder.selectEspecification',
      })}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={typeof value === 'string' ? Number(value) : value}
      disabled={disabled}
    >
      {data.map(item => (
        <Option key={item.IDMaterial} value={item.IDMaterial}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

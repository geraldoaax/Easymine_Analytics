import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
// import { formatMessage } from 'umi';
import { fetchProductionTypeCostCenter } from './services/api'

const { Option } = Select

function SelectTypeProduction({
  onChange,
  value,
  disabled,
  descricao,
  allowClear,
  allowSelectAll,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const dataTestId = rest['data-test-id'] || 'select-type-production'

  async function loadData() {
    setData([])

    setLoading(true)

    const result = await fetchProductionTypeCostCenter()

    if (result.length > 0) {
      setData(result)
    }

    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [value])

  return (
    <Select
      data-test-id={dataTestId}
      showSearch
      className={styles.inputStyle}
      placeholder={descricao}
      size="default"
      optionFilterProp="children"
      onChange={onChange}
      filterOption={(input, option) =>
        option.children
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
          TODOS
        </Option>
      )}
      {data.map(item => (
        <Option key={item.CentroCustoTipoProducaoID} value={item.CentroCustoTipoProducaoID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectTypeProduction)

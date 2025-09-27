import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { Select } from 'antd'
import _ from 'lodash'

import styles from './index.less'
import { fetch } from './services/api'
// import { formatMessage } from 'umi';

const { Option } = Select

function SelectSource({
  onChange,
  value,
  disabled,
  allowSelectAll = false,
  externalData = null,
  CentroCustoClassificacaoID = null,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])

    setLoading(true)

    const result = await fetch({ CentroCustoClassificacaoID })

    if (result.length > 0) {
      setData(result)
    }
    setLoading(false)
  }

  async function loadExternalData() {
    setData([])
    setLoading(true)

    const result = externalData.filter(({ OrigemID }) => OrigemID !== null)

    setData(result || [])
    setLoading(false)
  }

  useEffect(() => {
    _.isArray(externalData) ? loadExternalData() : loadData()
  }, [externalData])

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'activity.select.validationSource' })}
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
      {allowSelectAll && (
        <Option key={-1} value={-1}>
          TODOS
        </Option>
      )}
      {_.uniqBy(data, 'OrigemID').map(item => (
        <Option key={item.OrigemID} value={item.OrigemID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectSource)

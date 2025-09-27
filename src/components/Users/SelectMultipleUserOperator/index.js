import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import SelectMultipleBase from '@/components/SelectMultipleBase'
import { fetch } from './services/api'
import styles from './index.less'

function SelectMultipleUserOperator({
  onChange,
  value,
  disabled,
  allowClear = false,
  externalData,
  ...rest
}) {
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
    _.isArray(externalData) ? setData(externalData || []) : loadData()
  }, [externalData])

  return (
    <SelectMultipleBase
      className={styles.inputStyle}
      size="default"
      placeholder={formatMessage({ id: 'user.placeholder' })}
      optionFilterProp="children"
      onChange={onChange}
      allowClear={allowClear}
      filterOption={(input, option) =>
        option.label
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value}
      disabled={disabled}
      options={data}
      fieldLabel="Nome"
      fieldValue="UsuarioID"
      {...rest}
    />
  )
}

export default memo(SelectMultipleUserOperator)

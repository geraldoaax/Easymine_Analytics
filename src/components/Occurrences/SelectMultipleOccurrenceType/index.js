import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import SelectMultipleBase from '@/components/SelectMultipleBase'
import { fetchOccurrencesType } from './services/api'
import styles from './index.less'

function SelectMultipleOccurrenceType({
  onChange,
  value,
  disabled,
  Ativo,
  externalData,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)
    try {
      const result = await fetchOccurrencesType({})


      console.log(result, 'result LOADDATA')

      if (result && Array.isArray(result)) {
        setData(result)
      }
    } finally {
      setLoading(false)
    }
  }
  
  async function loadExternalData() {
    setData([])
    setLoading(true)
    const result = externalData
    setData(result || [])
    setLoading(false)
  }

  useEffect(() => {
    _.isArray(externalData) ? loadExternalData() : loadData()
  }, [
    externalData,
  
  ])

  return (
    <SelectMultipleBase
      className={styles.inputStyle}
      size="default"
      placeholder={formatMessage({ id: 'occurrenceType.placeholder.selectoOcurrenceType' })}
      optionFilterProp="children"
      onChange={onChange}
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
      fieldLabel="Descricao"
      fieldValue="OcorrenciaTipoID"
      {...rest}
    />
  )
}

export default memo(SelectMultipleOccurrenceType)

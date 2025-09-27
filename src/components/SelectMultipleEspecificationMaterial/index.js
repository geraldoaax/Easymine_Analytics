import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { fetchEspecificationMaterial } from './services/api'
import SelectMultipleBase from '../SelectMultipleBase'
import styles from './index.less'

function SelectMultipleMaterialType({
  onChange,
  value,
  disabled,
  externalData,
  extraOption,
  style = { width: '100%', minWidth: 207 },
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)
    try {
      const params = {}

      const result = await fetchEspecificationMaterial()

      if (_.isArray(result) && result.length > 0) {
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
  }, [externalData])

  return (
    <SelectMultipleBase
      className={styles.inputStyle}
      size="default"
      placeholder={formatMessage({
        id: 'materialSpecification.placeholder.selectEspecification',
      })}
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
      options={
        extraOption
          ? [
              {
                Descricao: extraOption.label,
                IDMaterial: extraOption.value,
              },
              ...data,
            ]
          : data
      }
      fieldLabel="Descricao"
      fieldValue="IDMaterial"
      style={style}
      {...rest}
    />
  )
}

export default memo(SelectMultipleMaterialType)

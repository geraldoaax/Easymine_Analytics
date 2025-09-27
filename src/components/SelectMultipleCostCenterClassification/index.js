import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { fetch } from './services/api'
import SelectMultipleBase from '../SelectMultipleBase'
import styles from './index.less'

function SelectMultipleCostCenterClassification({
  onChange,
  value,
  disabled,
  externalData,
  extraOption,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)
    try {
      let result = await fetch({ onlyWithMaterial: false })
      if (_.isArray(result) && result.length > 0) {
        const resultFilters = result
          .filter(item => item.Ativo === true)
          .sort((a, b) => a.Classificacao.localeCompare(b.Classificacao))
        setData(resultFilters)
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
        id: 'activity.select.validationCostCenter',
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
                Classificacao: extraOption.label,
                CentroCustoClassificacaoID: extraOption.value,
              },
              ...data,
            ]
          : data
      }
      fieldLabel="Classificacao"
      fieldValue="CentroCustoClassificacaoID"
      {...rest}
    />
  )
}

export default memo(SelectMultipleCostCenterClassification)

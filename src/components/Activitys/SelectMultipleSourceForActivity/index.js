import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import SelectMultipleBase from '@/components/SelectMultipleBase'
import { fetch } from './services/api'
import styles from './index.less'
import { groupBy } from './functions'

function SelectMultipleSourceForActivity({
  onChange,
  value,
  disabled,
  CentroCustoClassificacaoID,
  MaterialID,
  enableCuttingMiningMode = false,
  showCutMiningFront,
  externalData,
  extraOption,
  allowClear = false,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function handleChange(id) {
    const parsedId = Array.isArray(id) ? id : [id]
    onChange && onChange(parsedId.length === 1 ? parsedId[0] : parsedId, data)
  }

  async function loadData() {
    setData([])
    setLoading(true)
    try {
      if (
        !CentroCustoClassificacaoID &&
        !MaterialID &&
        !enableCuttingMiningMode
      ) {
        return setData([])
      }
      let result = []
      const centroDeCustoClassificacao = CentroCustoClassificacaoID
        ? Array.isArray(CentroCustoClassificacaoID)
          ? CentroCustoClassificacaoID?.join(',')
          : [CentroCustoClassificacaoID]
        : undefined
      if (MaterialID) {
        result = await fetch({
          CentroCustoClassificacaoID: centroDeCustoClassificacao,
          MaterialID,
        })
      } else {
        result = await fetch({
          CentroCustoClassificacaoID: centroDeCustoClassificacao,
        })
      }

      if (enableCuttingMiningMode) {
        result = await fetch({
          CentroCustoClassificacaoID,
          ModoCorteLavra: true,
          MaterialID: -1,
        })
      }

      if (Array.isArray(result)) {
        const sortedResult = result
          .sort((a, b) => a.Descricao.localeCompare(b.Descricao))
          .map(item => ({
            ...item,
            Descricao: `${item.Descricao}${
              showCutMiningFront && item.Parametro1
                ? ` (${item.Parametro1})`
                : ''
            } ${
              Array.isArray(item.OrigemID) ? `(${item.OrigemID.length})` : ''
            }`,
          }))

        setData(
          enableCuttingMiningMode
            ? groupBy(sortedResult, 'Descricao', 'OrigemID')
            : sortedResult
        )
      } else {
        setData([])
      }
    } finally {
      setLoading(false)
    }
  }

  async function loadExternalData() {
    setData([])
    setLoading(true)

    const result = externalData
      .filter(({ OrigemID }) => OrigemID !== null)
      .sort((a, b) => a.Descricao.localeCompare(b.Descricao))

    setData(result || [])
    setLoading(false)
  }

  useEffect(() => {
    _.isArray(externalData) ? loadExternalData() : loadData()
  }, [externalData, CentroCustoClassificacaoID, MaterialID])

  return (
    <SelectMultipleBase
      className={styles.inputStyle}
      size="default"
      placeholder={formatMessage({ id: 'activity.select.validationSource' })}
      optionFilterProp="children"
      onChange={handleChange}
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
      options={
        extraOption
          ? [
              {
                Descricao: extraOption.label,
                OrigemID: extraOption.value,
                ...extraOption,
              },
              ...data,
            ]
          : data
      }
      fieldLabel="Descricao"
      fieldValue="OrigemID"
      {...rest}
    />
  )
}

export default memo(SelectMultipleSourceForActivity)

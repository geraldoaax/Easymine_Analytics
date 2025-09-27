import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import SelectMultipleBase from '@/components/SelectMultipleBase'
import { fetch, fetchDestinySubclassification } from './services/api'
import styles from './index.less'

function SelectMultipleDestinyForActivity({
  onChange,
  value,
  disabled,
  CentroCustoClassificacaoID,
  MaterialID,
  externalData,
  allowClear = false,
  extraOption,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)
    try {
      if (!CentroCustoClassificacaoID) {
        return
      }
      let result
      const centroDeCustoClassificacao = CentroCustoClassificacaoID
        ? Array.isArray(CentroCustoClassificacaoID)
          ? CentroCustoClassificacaoID?.join(',')
          : [CentroCustoClassificacaoID]
        : undefined

      result = await fetch({
        CentroCustoClassificacaoID: centroDeCustoClassificacao,
      })

      if (result && result?.data?.length > 0) {
        if (MaterialID) {
          const filtered = result?.data
            .filter(item => +item.TipoMaterialID === +MaterialID)
            .sort((a, b) => a.Descricao.localeCompare(b.Descricao))
          setData(filtered)
        } else {
          const sortedResult = result?.data.sort((a, b) =>
            a.Descricao.localeCompare(b.Descricao)
          )
          setData(sortedResult)
        }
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
  }, [CentroCustoClassificacaoID, MaterialID, externalData])

  return (
    <SelectMultipleBase
      className={styles.inputStyle}
      size="default"
      placeholder={formatMessage({
        id: 'flow.placeholder.destiny',
      })}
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
      fieldLabel="Descricao"
      fieldValue="DestinoID"
      {...rest}
    />
  )
}

export default memo(SelectMultipleDestinyForActivity)

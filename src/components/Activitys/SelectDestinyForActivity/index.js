import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { fetch, fetchDestinySubclassification } from './services/api'
import { formatMessage } from 'umi'
const { Option } = Select

function SelectDestinyForActivity({
  onChange,
  value,
  disabled,
  CentroCustoClassificacaoID,
  DestinySubclassificationID,
  MaterialID,
  allowSelectAll = false,
  externalData,
  allowClear = true,
  extraOption,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])

    if (!CentroCustoClassificacaoID) {
      return
    }
    setLoading(true)

    let result

    if (
      DestinySubclassificationID === null ||
      DestinySubclassificationID === undefined
    ) {
      result = await fetch({ CentroCustoClassificacaoID })
    } else if (
      DestinySubclassificationID !== null &&
      DestinySubclassificationID !== undefined
    ) {
      result = await fetchDestinySubclassification({
        CentroCustoClassificacaoID,
        DestinySubclassificationID,
      })
    } else {
      return
    }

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
    setLoading(false)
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
  }, [
    CentroCustoClassificacaoID,
    MaterialID,
    DestinySubclassificationID,
    externalData,
  ])

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'flow.placeholder.destiny' })}
      size="default"
      optionFilterProp="children"
      onChange={(id, option) => {
        onChange && onChange(id, data)
      }}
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
      {...rest}
    >
      {allowSelectAll && (
        <Option key={-1} value={-1}>
          {formatMessage({ id: 'expressions.all' })}
        </Option>
      )}
      {extraOption && (
        <Option key={extraOption.value} value={extraOption.value}>
          {extraOption.label}
        </Option>
      )}
      {_.uniqBy(data).map(item => (
        <Option key={item.DestinoID} value={item.DestinoID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectDestinyForActivity)

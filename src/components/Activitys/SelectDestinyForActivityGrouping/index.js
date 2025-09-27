import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { fetchDestinationGrouping } from './services/api'
import { formatMessage } from 'umi'
import _ from 'lodash'

const { Option } = Select

function SelectDestinyForActivityGrouping({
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
    let result = []

    try {
      setLoading(true)
      if (MaterialID) {
        result = await fetchDestinationGrouping({
          MaterialID,
        })
        if (Array.isArray(result)) {
          const sortedResult = result.sort((a, b) =>
            a.Descricao.localeCompare(b.Descricao)
          )
          setData(sortedResult)

          // Verifica se há apenas um item e faz o autoselect
          if (sortedResult.length === 1) {
            const singleItem = sortedResult[0]
            onChange && onChange(singleItem.DestinoID, sortedResult)
          }
        } else {
          setData([])
        }
      }
    } catch (error) {
      console.error(error)
      setData([])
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

    // Verifica se há apenas um item e faz o autoselect
    if (result.length === 1) {
      const singleItem = result[0]
      onChange && onChange(singleItem.DestinoID, result)
    }
  }

  useEffect(() => {
    _.isArray(externalData) ? loadExternalData() : loadData()
  }, [MaterialID, externalData])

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
      value={value || undefined}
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

export default memo(SelectDestinyForActivityGrouping)

import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { formatMessage } from 'umi'
import { fetch, fetchOnlyLink, fetchOnlyLinkAssociation } from './services/api'

const { Option } = Select

function SelectDestinySubclassification({
  onChange,
  value,
  disabled,
  allowSelectAll = false,
  loadAllgrouping = false,
  tipoMaterial,
  tipoMaterialOnlyLink,
  CentroCustoClassificacaoID,
  addDestination,
  DestinoID,
  SectorID,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)

    let result = []

    if (loadAllgrouping === true) {
      result = await fetch({})
      if (result.length > 0) {
        setData(result)
        // Verifica se há apenas um item e faz o autoselect
        if (result.length === 1) {
          const singleItem = result[0]
          onChange && onChange(singleItem.AgrupamentoDestinoID, result)
        }
      }
    } else if (
      (!addDestination && DestinoID) ||
      (addDestination && DestinoID)
    ) {
      result = await fetchOnlyLinkAssociation({
        DestinoID,
      })
      if (result.length > 0) {
        setData(result)
        // Verifica se há apenas um item e faz o autoselect
        if (result.length === 1) {
          const singleItem = result[0]
          onChange && onChange(singleItem.AgrupamentoDestinoID, result)
        }
      }
    } else {
      if (!addDestination && tipoMaterial) {
        result = await fetch({ tipoMaterial })
        if (result.length > 0) {
          setData(result)
          // Verifica se há apenas um item e faz o autoselect
          if (result.length === 1) {
            const singleItem = result[0]
            onChange && onChange(singleItem.AgrupamentoDestinoID, result)
          }
        }
      }
      if (
        !addDestination &&
        tipoMaterialOnlyLink &&
        CentroCustoClassificacaoID != null &&
        (SectorID !== null || SectorID !== undefined)
      ) {
        result = await fetchOnlyLink({
          tipoMaterial: tipoMaterialOnlyLink,
          CentroCustoClassificacaoID,
          SectorID,
        })
        if (result.length > 0) {
          setData(result)
          // Verifica se há apenas um item e faz o autoselect
          if (result.length === 1) {
            const singleItem = result[0]
            onChange && onChange(singleItem.AgrupamentoDestinoID, result)
          }
        }
      }
      // if (
      //   addDestination &&
      //   CentroCustoClassificacaoID == null &&
      //   (SectorID !== null || SectorID !== undefined)
      // ) {
      //   result = await fetchOnlyLink({
      //     SectorID,
      //   })
      //   if (result.length > 0) {
      //     setData(result)
      //     // Verifica se há apenas um item e faz o autoselect
      //     if (result.length === 1) {
      //       const singleItem = result[0]
      //       onChange && onChange(singleItem.AgrupamentoDestinoID, result)
      //     }
      //   }
      // }
    }

    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [
    value,
    tipoMaterial,
    tipoMaterialOnlyLink,
    CentroCustoClassificacaoID,
    SectorID,
    DestinoID,
  ])

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({
        id: 'activity.placeholder.SelectDestinyGrouping',
      })}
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
      allowClear={true}
      {...rest}
    >
      {allowSelectAll && (
        <Option key={-1} value={-1}>
          {formatMessage({ id: 'expressions.all' })}
        </Option>
      )}
      {data.map(item => (
        <Option
          key={item.AgrupamentoDestinoID}
          value={item.AgrupamentoDestinoID}
        >
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectDestinySubclassification)

import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import SelectMultipleBase from '@/components/SelectMultipleBase'
import { fetchSelectEquipmentTag } from './services/api'
import styles from './index.less'

function SelectMultipleEquipmentTag({
  onChange,
  value,
  disabled,
  SetorID,
  EquipamentoTipoRastreamentoID,
  filterEquipmentModelID,
  filterEquipmentClassificationID,
  filterEquipmentTypeID,
  filterEquipmentOwnerID,
  externalData,
  allowClear = false,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  function filterIsNotDefined(filter, optionAllID = -1) {
    if (Array.isArray(filter) && filter.includes(optionAllID)) return true
    return [optionAllID, null, undefined].includes(filter) ? true : false
  }

  function mapFilter(filter) {
    if (Array.isArray(filter)) return filter
    if (!Number.isNaN(filter)) return [filter]
    return []
  }

  async function loadData() {
    setData([])
    setLoading(true)
    try {
      const result = await fetchSelectEquipmentTag({
        SetorID: SetorID?.toString(),
        EquipamentoTipoRastreamentoID,
      })

      if (result && Array.isArray(result)) {
        const filterEquipmentModel = mapFilter(filterEquipmentModelID)
        const filterEquipmentClassification = mapFilter(
          filterEquipmentClassificationID
        )
        const filterEquipmentType = mapFilter(filterEquipmentTypeID)

        const filterEquipmentOwner = mapFilter(filterEquipmentOwnerID)

        const filteredResults = result.filter(
          item =>
            (filterIsNotDefined(filterEquipmentModelID) ||
              filterEquipmentModel.includes(item.EquipamentoModeloID)) &&
            (filterIsNotDefined(filterEquipmentClassificationID) ||
              filterEquipmentClassification.includes(
                item.EquipamentoClassificacaoID
              )) &&
            (filterIsNotDefined(filterEquipmentTypeID) ||
              filterEquipmentType.includes(item.EquipamentoTipoID)) &&
            (filterIsNotDefined(filterEquipmentOwnerID, -11) ||
              filterEquipmentOwner.includes(item.EquipamentoProprietarioID))
        )
        setData(
          filteredResults
            .map(item => ({
              ...item,
              Tag: `${item.TagPrefixo}-${item.TagNumero}`,
            }))
            .sort((a, b) => a.Tag.localeCompare(b.Tag)) || []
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

    setData(result || [])
    setLoading(false)
  }

  useEffect(() => {
    _.isArray(externalData) ? loadExternalData() : loadData()
  }, [
    SetorID,
    EquipamentoTipoRastreamentoID,
    externalData,
    filterEquipmentClassificationID,
    filterEquipmentTypeID,
    filterEquipmentModelID,
    filterEquipmentOwnerID,
  ])

  return (
    <SelectMultipleBase
      className={styles.inputStyle}
      size="default"
      placeholder={formatMessage({ id: 'equipment.tag.placeholder' })}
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
      fieldLabel="Tag"
      fieldValue="EquipamentoID"
      {...rest}
    />
  )
}

export default memo(SelectMultipleEquipmentTag)

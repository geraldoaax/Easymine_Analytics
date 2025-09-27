import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import SelectMultipleBase from '@/components/SelectMultipleBase'
import { fetchEquipmentsType } from './services/api'
import styles from './index.less'

function SelectMultipleEquipmentType({
  onChange,
  value,
  disabled,
  SetorID,
  EquipamentoTipoRastreamentoID,
  EquipamentoClassificacaoID,
  externalData,
  allowClear = false,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)
    try {
      const result = await fetchEquipmentsType({
        SetorID: SetorID?.toString(),
        EquipamentoTipoRastreamentoID,
        EquipamentoClassificacaoID: EquipamentoClassificacaoID?.toString(),
      })

      if (result && Array.isArray(result)) {
        setData(
          result.filter(({ EquipamentoTipoID }) => EquipamentoTipoID !== 0)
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
    EquipamentoClassificacaoID,
  ])

  return (
    <SelectMultipleBase
      className={styles.inputStyle}
      size="default"
      placeholder={formatMessage({ id: 'equipmentType.select.placeholder' })}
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
      fieldValue="EquipamentoTipoID"
      {...rest}
    />
  )
}

export default memo(SelectMultipleEquipmentType)

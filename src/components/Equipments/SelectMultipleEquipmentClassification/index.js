import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import SelectMultipleBase from '@/components/SelectMultipleBase'
import { fetchEquipmentsClassification } from './services/api'
import styles from './index.less'

function SelectMultipleEquipmentClassification({
  onChange,
  value,
  disabled,
  SetorID,
  EquipamentoTipoRastreamentoID,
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
      const result = await fetchEquipmentsClassification({
        SetorID: SetorID?.toString(),
        EquipamentoTipoRastreamentoID,
      })

      if (result && Array.isArray(result)) {
        setData(
          result
            .filter(
              ({ EquipamentoClassificacaoID }) =>
                EquipamentoClassificacaoID !== 0
            )
            .map(item => ({
              ...item,
              Descricao: item.Descricao.replace('EQUIPAMENTO DE', ''),
            }))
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
  }, [SetorID, EquipamentoTipoRastreamentoID, externalData])

  return (
    <SelectMultipleBase
      className={styles.inputStyle}
      size="default"
      placeholder={formatMessage({
        id: 'equipment.input.equipmentsClassification',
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
      fieldValue="EquipamentoClassificacaoID"
      {...rest}
    />
  )
}

export default memo(SelectMultipleEquipmentClassification)

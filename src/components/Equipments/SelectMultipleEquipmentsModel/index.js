import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import SelectMultipleBase from '@/components/SelectMultipleBase'
import { fetchEquipmentsModel } from './services/api'
import styles from './index.less'

function SelectMultipleEquipmentsModel({
  onChange,
  value,
  disabled,
  SetorID,
  EquipamentoTipoRastreamentoID,
  EquipamentoClassificacaoID,
  EquipamentoTipoID,
  Ativo,
  externalData,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)
    try {
      const result = await fetchEquipmentsModel({
        SetorID,
        EquipamentoTipoRastreamentoID,
        EquipamentoTipoID: EquipamentoTipoID?.toString(),
        EquipamentoClassificacaoID: EquipamentoClassificacaoID?.toString(),
      })

      if (result && Array.isArray(result)) {
        const filteredActive =
          Ativo == undefined
            ? result
            : result.filter(item => item.Ativo === Ativo)
        setData(filteredActive)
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
    EquipamentoTipoID,
  ])

  return (
    <SelectMultipleBase
      className={styles.inputStyle}
      size="default"
      placeholder={formatMessage({ id: 'equipment.select.model' })}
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
      options={data}
      fieldLabel="Descricao"
      fieldValue="EquipamentoModeloID"
      {...rest}
    />
  )
}

export default memo(SelectMultipleEquipmentsModel)

import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import SelectMultipleBase from '@/components/SelectMultipleBase'
import { fetchEquipmentsProprietary } from './services/api'
import styles from './index.less'

function SelectMultipleEquipmentsProprietary({
  onChange,
  value,
  disabled,
  externalData,
  allowClear = false,
  SetorID,
  EquipamentoClassificacaoID,
  EquipamentoTipoID,
  EquipamentoModeloID,
  Ativo,
  extraOption,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])

    setLoading(true)

    const result = await fetchEquipmentsProprietary({
      SetorID: SetorID?.toString(),
      EquipamentoClassificacaoID: EquipamentoClassificacaoID?.toString(),
      EquipamentoTipoID: EquipamentoTipoID?.toString(),
      EquipamentoModeloID: EquipamentoModeloID?.toString(),
    })

    if (result?.length > 0) {
      const filteredActive =
        Ativo == undefined
          ? result
          : result.filter(item => item.Ativo === Ativo)
      setData(filteredActive)
    }
    setLoading(false)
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
    externalData,
    SetorID,
    EquipamentoClassificacaoID,
    EquipamentoTipoID,
    EquipamentoModeloID,
  ])

  return (
    <SelectMultipleBase
      className={styles.inputStyle}
      size="default"
      placeholder={formatMessage({ id: 'equipment.select.proprietary' })}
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
      fieldValue="EquipamentoProprietarioID"
      optionAllID={-11}
      {...rest}
    />
  )
}

export default memo(SelectMultipleEquipmentsProprietary)

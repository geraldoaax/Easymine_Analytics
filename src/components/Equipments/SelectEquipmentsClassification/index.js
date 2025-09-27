import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import { fetchEquipmentsClassification } from './services/api'
import styles from './index.less'

const { Option } = Select

function SelectEquipmentsClassification({
  onChange,
  value,
  disabled,
  SetorID,
  report,
  EquipamentoTipoRastreamentoID,
  dataEquipmentClassification,
  equipmentClassificationID,
  allowSelectAll,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [select, setSelect] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)

    try {
      const result = await fetchEquipmentsClassification({
        SetorID,
        EquipamentoTipoRastreamentoID,
      })

      if (Array.isArray(result) && result.length > 0) {
        setData(result)
      }

    } catch (error) {
      console.error(error)
    } finally {

      setLoading(false)
    }
  }

  function getSelect(dataEquipmentClassification) {
    const uniqueSelectItens = [
      ...new Set(
        dataEquipmentClassification.map(data => data.EquipamentoClassificacao)
      ),
    ]
    return setSelect(uniqueSelectItens)
  }

  useEffect(() => {
    if (report) {
      getSelect(dataEquipmentClassification)
    } else {
      loadData()
    }
  }, [
    value,
    SetorID,
    EquipamentoTipoRastreamentoID,
    dataEquipmentClassification,
    equipmentClassificationID,
  ])

  return (
    <Select
      style={{ minWidth: 200 }}
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({
        id: 'equipment.input.equipmentsClassification',
      })}
      size="default"
      optionFilterProp="children"
      onChange={onChange}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value}
      disabled={disabled}
      {...rest}
    >
      {(report || allowSelectAll) && (
        <Option key={-1} value={-1}>
          {formatMessage({ id: 'expressions.all', })}
        </Option>
      )}
      {report
        ? select.map(item => (
          <Option key={item} value={item}>
            {item && item.replace('EQUIPAMENTO DE', '')}
          </Option>
        ))
        : data.map(item => (
          <Option
            key={item.EquipamentoClassificacaoID}
            value={item.EquipamentoClassificacaoID}
          >
            {item.Descricao.replace('EQUIPAMENTO DE', '')}
          </Option>
        ))}
    </Select>
  )
}

export default memo(SelectEquipmentsClassification)

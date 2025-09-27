import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { formatMessage } from 'umi'
import { fetchMaterialType } from './services/api'
import { StaticSelect } from '@/components/StaticSelect'

const { Option } = Select

function SelectMaterialType({
  onChange,
  value,
  disabled,
  CentroCustoClassificacaoID,
  EspMaterialID,
  allowSelectAll,
  extraOption,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    if (
      _.isArray(data) &&
      data.find(({ TipoMaterialID }) => TipoMaterialID === value)
    )
      return

    setData([])

    setLoading(true)
    const params = {}
    if (CentroCustoClassificacaoID && CentroCustoClassificacaoID !== -1) {
      params.CentroCustoClassificacaoID = CentroCustoClassificacaoID
    }
    if (EspMaterialID && EspMaterialID !== -1) {
      params.EspMaterialID = EspMaterialID
    }
    try {
      const result = await fetchMaterialType(params)

      if (_.isArray(result) && result.length > 0) {
        setData(result)
      }
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  function getSelectedByValue(value) {
    if (value === -1 && allowSelectAll) {
      return 'TODOS'
    }

    const item = _.find(data, item => item.TipoMaterialID === value)

    return _.get(item, 'Descricao', '')
  }

  useEffect(() => {
    loadData()
  }, [CentroCustoClassificacaoID, EspMaterialID])

  if (disabled) return <StaticSelect
    minSize={200}
    value={getSelectedByValue(value)} />

  return (
    <Select
      style={{ minWidth: 200 }}
      className={styles.inputStyle}
      showSearch
      size="default"
      optionFilterProp="children"
      onChange={onChange}
      placeholder={formatMessage({ id: 'flow.placeholder.typematerial' })}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={typeof value === 'string' ? Number(value) : value}
      disabled={disabled}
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
      {data.map(item => (
        <Option key={item.TipoMaterialID} value={item.TipoMaterialID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectMaterialType)

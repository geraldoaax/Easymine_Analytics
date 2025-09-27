import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { formatMessage, history } from 'umi'
import { fetch } from './services/api'
import { StaticSelect } from '@/components/StaticSelect'

const { Option } = Select

function SelectCenterCostClassification({
  SectorID,
  CentroCustoID,
  onChange,
  value,
  disabled,
  blacklist = [],
  whitelist,
  onlyWithMaterial = false,
  allowSelectAll = false,
  allowClear = false,
  activeCheckParameter = true,
  extraOption,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    if (
      _.isArray(data) &&
      data.find(
        ({ CentroCustoClassificacaoID }) => CentroCustoClassificacaoID === value
      )
    )
      return

    setData([])

    setLoading(true)

    let result = await fetch({ onlyWithMaterial })

    if (_.isArray(result) && result.length > 0) {
      if (whitelist && whitelist.length > 0) {
        result = result.filter(item =>
          whitelist.find(id => item.CentroCustoClassificacaoID === parseInt(id))
        )
      }

      const resultFilters = result.filter(
        item =>
          item.Ativo === true &&
          (SectorID ? SectorID === item.SetorID : true) &&
          (CentroCustoID ? CentroCustoID === item.CentroCustoID : true) &&
          (_.isEmpty(blacklist) ||
            !blacklist.find(
              Classificacao => item.Classificacao === Classificacao
            ))
      )

      console.log('resultFilters', value, resultFilters)
      setData(resultFilters)
    }
    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [whitelist, SectorID, onlyWithMaterial])

  if (!loading && data.length === 0 && activeCheckParameter)
    return (
      <StaticSelect
        value={formatMessage({ id: 'parameter.check.84' })}
        onClick={() => {
          history.push('/dashboard/basic/configuration/registers/Parameters')
        }}
      />
    )

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({
        id: 'activity.select.validationCostCenter',
      })}
      size="default"
      optionFilterProp="children"
      onChange={onChange}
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
      {data.map(item => (
        <Option
          key={item.CentroCustoClassificacaoID}
          value={item.CentroCustoClassificacaoID}
        >
          {item.Classificacao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectCenterCostClassification)

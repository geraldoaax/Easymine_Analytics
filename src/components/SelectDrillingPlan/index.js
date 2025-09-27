import React, { memo, useEffect, useState } from 'react'
import { Input, Select } from 'antd'
import { formatMessage, getLocale } from 'umi'
import { getDrillingPlans } from './services/api'
import styles from './index.less'

const { Option } = Select

function SelectDrillingPlan({
  onChange,
  value,
  disabled,
  PlanoPerfuracaoID,
  report,
  dataPlanosPerfuracao,
  allowSelectAll = false,
  allowClear = false,
  statusFilter = [],
  disableFilter = [],
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [select, setSelect] = useState([])

  function getDescription(planData) {
    return planData
      ? `${planData.PlanoPerfuracao} (${planData.Tipo}) ${
          planData.StatusID === 3
            ? ` (${formatMessage({ id: 'expressions.finalized' })})`
            : ''
        }`
      : ''
  }

  async function loadData() {
    setData([])
    setLoading(true)

    const result = await getDrillingPlans(
      statusFilter.length ? { Status: statusFilter } : {}
    )

    if (result && Array.isArray(result) && result.length) {
      result.sort((a, b) =>
        String(a.HoraInicial)
          .toLowerCase()
          .localeCompare(String(b.HoraFinal).toLowerCase(), getLocale(), {
            numeric: true,
          })
      )
      setData(result.filter(({ PlanoPerfuracaoID }) => PlanoPerfuracaoID !== 0))
    }
    setLoading(false)
  }

  function getSelect(dataPlanosPerfuracao) {
    const uniqueSelectItens = [
      ...new Set(dataPlanosPerfuracao.map(data => data.PlanoPerfuracaoID)),
    ]
    return setSelect(uniqueSelectItens)
  }

  useEffect(() => {
    if (report) {
      getSelect(dataPlanosPerfuracao)
    } else {
      loadData()
    }
  }, [value, PlanoPerfuracaoID, dataPlanosPerfuracao])

  function options() {
    return data.map((item, index) => {
      return (
        <Option
          key={item.PlanoPerfuracaoID}
          value={item.PlanoPerfuracaoID}
          disabled={disableFilter.includes(item.StatusID)}
        >
          {getDescription(item)}
        </Option>
      )
    })
  }

  const handleChange = value => {
    const optionData = data.find(item => item.PlanoPerfuracaoID === value)
    onChange && onChange(value, optionData)
  }

  if (disabled) {
    const valueData = data.find(item => item.PlanoPerfuracaoID === value)

    return (
      <Input
        className={styles.inputDisabled}
        value={valueData ? getDescription(valueData) : value}
        disabled
      />
    )
  }

  return (
    <Select
      style={{ minWidth: 200 }}
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'drilling.plans.select.placeholder' })}
      size="default"
      allowClear={allowClear}
      optionFilterProp="children"
      onChange={handleChange}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value}
      disabled={disabled}
      data-test-id="select-drilling-plans"
    >
      {(allowSelectAll || report) && (
        <Option key={-1} value={-1}>
          {formatMessage({ id: 'expressions.all' })}
        </Option>
      )}
      {report
        ? select.map(item => (
            <Option key={item} value={item}>
              {item}
            </Option>
          ))
        : options()}
    </Select>
  )
}

export default memo(SelectDrillingPlan)

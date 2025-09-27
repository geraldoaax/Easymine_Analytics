import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage, getLocale } from 'umi'
import { getPeriods } from './services/api'
import styles from './index.less'

const { Option } = Select

function SelectPeriod({
  onChange,
  value,
  disabled,
  PeriodoID,
  report,
  dataPeriodos,
  allowSelectAll = false,
  allowClear = false,
  showInactive = false,
  disableInactive = true,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [select, setSelect] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)

    const result = await getPeriods(
      showInactive
        ? {}
        : { activeOnly: true }
    )

    if (result && result.length) {
      result.sort((a, b) =>
        (String(a.HoraInicial).toLowerCase())
          .localeCompare(
            String(b.HoraFinal).toLowerCase(), getLocale(), { numeric: true })
      )
      setData(result.filter(({ PeriodoID }) =>
        PeriodoID !== 0
      ))
    }
    setLoading(false)
  }

  function getSelect(dataPeriodos) {
    const uniqueSelectItens = [
      ...new Set(dataPeriodos.map(data => data.PeriodoID)),
    ]
    return setSelect(uniqueSelectItens)
  }

  useEffect(() => {
    if (report) {
      getSelect(dataPeriodos)
    } else {
      loadData()
    }
  }, [
    value,
    PeriodoID,
    dataPeriodos,
  ])

  function options() {
    let lastShift = 0;
    return data.map((item, index) => {
      lastShift += item.Ativo ? 1 : 0
      return <Option
        key={item.PeriodoID}
        value={item.PeriodoID}
        disabled={disableInactive && !item.Ativo}
        hidden={!showInactive && !item.Ativo}
      >
        {`${item.Descricao} (${item.HoraInicial} - ${item.HoraFinal}) ${item.Ativo
          ? `${formatMessage({ id: 'field.shift' })} ${lastShift}`
          : `(${formatMessage({ id: 'expressions.inativo' })})`
          }`}
      </Option>
    })
  }

  return (
    <Select
      style={{ minWidth: 200 }}
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'periods.select' })}
      size="default"
      allowClear={allowClear}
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
      data-test-id="select-periods"
    >
      {(allowSelectAll || report) && (
        <Option key={-1} value={-1}>
          {formatMessage({ id: 'expressions.all', })}
        </Option>
      )}
      {report
        ? select.map(item => (
          <Option key={item} value={item}>
            {item}
          </Option>
        ))
        : options()
      }
    </Select>
  )
}

export default memo(SelectPeriod)

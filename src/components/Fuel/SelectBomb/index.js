import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage, getLocale } from 'umi'
import { getBombs } from './services/api'
import styles from './index.less'

const { Option } = Select

function SelectBomb({
  onChange,
  value,
  disabled,
  BombaID,
  report,
  dataBomba,
  tankID = -1,
  allowSelectAll = false,
  allowClear = false,
  showInactive = false,
  disableInactive = true,
  placeholder = formatMessage({ id: 'bomb.select.placeholder' }),
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [dataFull, setDataFull] = useState([])
  const [select, setSelect] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)

    const result = await getBombs()

    if (result?.length > 0) {
      result.sort((a, b) => (String(a.Descricao).toLowerCase()).localeCompare(String(b.Descricao).toLowerCase(), getLocale(), { numeric: true }))
      setDataFull(result)
      setData(
        tankID === -1
          ? result
          : (result.filter(({ BombaID, Bicos }) =>
            Bicos.length
              ? (Bicos.some(({ Compartimento }) =>
                Compartimento.TanqueID === tankID
              ))
              : BombaID !== 0)
          )
      );
    }
    setLoading(false)
  }

  function getSelect(dataBomba) {
    const uniqueSelectItens = [
      ...new Set(dataBomba.map(data => data.BombaID)),
    ]
    return setSelect(uniqueSelectItens)
  }

  useEffect(() => {
    if (report) {
      getSelect(dataBomba)
    } else {
      loadData()
    }
  }, [
    value,
    BombaID,
    dataBomba,
  ])

  useEffect(() => {
    setData(
      tankID === -1
        ? dataFull
        : (dataFull.filter(({ BombaID, Bicos }) =>
          Bicos.length
            ? (Bicos.some(({ Compartimento }) =>
              Compartimento.TanqueID === tankID
            ))
            : BombaID !== 0)
        )
    );
  }, [tankID])

  return (
    <Select
      style={{ minWidth: 200 }}
      className={styles.inputStyle}
      showSearch
      placeholder={placeholder}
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
      data-test-id="select-add-supply.point"
    >
      {report && (
        <Option key={'TODOS'} value={-1}>
          TODOS
        </Option>
      )}
      {allowSelectAll && (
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
        : data.map(item => (
          <Option
            key={item.BombaID}
            value={item.BombaID}
            disabled={disableInactive && !item.Ativo}
            hidden={!showInactive && !item.Ativo}
          >
            {item.Descricao}
            {!item.Ativo ? ` (${formatMessage({ id: 'expressions.inativo' })})` : ''}
          </Option>
        ))}
    </Select>
  )
}

export default memo(SelectBomb)

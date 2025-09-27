import React, { memo, useEffect, useState } from 'react'
import { Select, Row, Col } from 'antd'
import { formatMessage, getLocale } from 'umi'
import { getUnitMeasurement } from './services/api'
import { StaticSelect } from '@/components/StaticSelect'
import styles from './index.less'

const { Option } = Select

function SelectMaterial({
  onChange,
  getDataMaterial,
  value,
  disabled,
  readOnly,
  materialID,
  report,
  dataMaterial,
  notAllowedIds = [],
  allowSelectAll = false,
  allowClear = false,
  showInactive = false,
  disableInactive = true,
  sideComponent = <></>,
  placeholder = formatMessage({ id: 'material.select.placeholder' }),
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [allData, setAllData] = useState([])
  const [select, setSelect] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)

    const result = await getUnitMeasurement()

    if (result && _.isArray(result) && result.length) {
      result.sort((a, b) => (String(a.Descricao).toLowerCase()).localeCompare(String(b.Descricao).toLowerCase(), getLocale(), { numeric: true }))
      setAllData(result);
      removeNotAllowedIds(result);

      if (value && value != -1) {
        getDataMaterial && getDataMaterial(result.find(({ MaterialID }) => MaterialID === value))
        onChange && onChange(value)
      }

    }
    setLoading(false)
  }

  function getSelect(dataMaterial) {
    const uniqueSelectItens = [
      ...new Set(dataMaterial.map(data => data.MaterialID)),
    ]
    return setSelect(uniqueSelectItens)
  }

  function getSelectedByValue(value) {
    if (value === -1 && allowSelectAll) {
      return formatMessage({ id: 'expressions.all' })
    }
    const item = _.find(allData, item => item.MaterialID === value)

    return item?.Descricao ?? ''
  }

  function removeNotAllowedIds(data) {
    const ids = notAllowedIds.map(({ MaterialID }) => MaterialID)
    setData(
      notAllowedIds.length
        ? data.filter(({ MaterialID }) => {
          return !ids.includes(MaterialID)
        })
        : data
    )
  }

  useEffect(() => {
    removeNotAllowedIds(allData)
  }, [notAllowedIds])

  useEffect(() => {
    if (data.length) {
      if (value) {
        onChange && onChange()
      }
      getDataMaterial && getDataMaterial(data.find(material => material.MaterialID === value))
    }
  }, [materialID])

  useEffect(() => {
    if (report) {
      getSelect(dataMaterial)
    } else {
      loadData()
    }
  }, [
    value,
    materialID,
    dataMaterial,
  ])

  return (
    readOnly
      ? <StaticSelect
        dataTestId="select-add-material"
        value={getSelectedByValue(value)}
      />
      : <Row className={styles.rowSelect}>
        <Col className={styles.colSelect}>
          <Select
            style={{ minWidth: 200 }}
            className={styles.inputStyle}
            showSearch
            placeholder={placeholder}
            size="default"
            allowClear={allowClear}
            optionFilterProp="children"
            onChange={(value) => {
              onChange && onChange(value)
              getDataMaterial && getDataMaterial(data.find(material => material.MaterialID === value))
            }}
            filterOption={(input, option) =>
              option.props.children
                .toString()
                .toLowerCase()
                .indexOf(input.toString().toLowerCase()) >= 0
            }
            loading={loading}
            value={value}
            disabled={disabled}
            data-test-id="select-add-material"
          >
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
                  key={item.MaterialID}
                  value={item.MaterialID}
                  disabled={disableInactive && !item.Ativo}
                  hidden={!showInactive && !item.Ativo}
                >
                  {item.Descricao}
                </Option>
              ))}
          </Select>
        </Col>
        {sideComponent}
      </Row>
  )
}

export default memo(SelectMaterial)

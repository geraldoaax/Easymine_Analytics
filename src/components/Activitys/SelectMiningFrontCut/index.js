import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { formatMessage } from 'umi'
import { fetch } from './services/api'
import { getLocale } from 'umi'

const { Option } = Select

/**
 *
 * @param {object} props
 * @param {(value:number|null)=>void} props.onChange
 * @param {number} props.value
 * @param {boolean} [props.disabled]
 * @param {boolean} [props.allowSelectAll]
 * @param {boolean} [props.allowClear]
 * @param {{ value:number, label:string}} [props.extraOption]
 * @returns
 */
function SelectMiningFrontCut({
  onChange,
  value,
  disabled,
  OrigemID,
  allowSelectAll = false,
  allowClear = false,
  extraOption,
  ...rest
}) {
  const [selectValue, setSelectValue] = useState(value)
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    try {
      setLoading(true)
      const result = await fetch()
      if (Array.isArray(result)) {
        const filterOrigin = result.filter(({ FrenteLocalID }) => {
          if (!OrigemID || OrigemID == null || OrigemID == -1) {
            value = -1
            return true
          }
          return FrenteLocalID === OrigemID
        })
        const filterParametro1 = filterOrigin.reduce((prev, current) => {
          const parseValue =
            current.Parametro1 === null ? '-' : current.Parametro1

          const alreadyAdded = prev.find(
            prevItem => String(prevItem.value) === String(parseValue)
          )
          if (!alreadyAdded) {
            prev.push({
              label: parseValue,
              value: parseValue,
            })
          }
          return prev
        }, [])
        const sortedResult = filterParametro1.sort((a, b) =>
          a.label.localeCompare(b.label, getLocale(), { numeric: true })
        )

        setData(sortedResult)
      } else {
        setData([])
      }
    } catch (error) {
      console.error(error)
      setData([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    setSelectValue(value || -1)
  }, [value])

  useEffect(() => {
    setSelectValue(-1)
    loadData()
  }, [OrigemID])

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'field.lavra.cut' })}
      size="default"
      optionFilterProp="children"
      onChange={id => {
        onChange && onChange(id, data)
        setSelectValue(id)
      }}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={selectValue}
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
      {_.uniqBy(data).map(item => (
        <Option key={item.value} value={item.value}>
          {item.label}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectMiningFrontCut)

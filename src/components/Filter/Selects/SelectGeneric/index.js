import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'
import { StaticSelect } from '@/components/StaticSelect'

const { Option } = Select

export const SelectGenerics = ({
  onChange,
  value,
  disabled,
  options,
  loading,
  propertyLabel = 'label',
  propertyId = 'value',
  placeholder,
  allowSelectAll = false,
  allowClear = false,
  allValue = -1,
  allLabel = 'expressions.all',
  minWidth = 200,
  customSort = null,
  customRender = null,
}) => {
  const [optionsItems, setOptionsItems] = useState([])
  const _allLabel = formatMessage({ id: allLabel }).toUpperCase()

  function filterDuplicates(options) {
    if (!_.isArray(options)) return []

    const uniqueOptions = options
      .filter(
        (current, index, _options) =>
          _options.findIndex(t => t[propertyId] === current[propertyId]) ===
          index
      )
      .map(data => ({
        [propertyId]: data[propertyId],
        [propertyLabel]: data[propertyLabel],
      }))

    const sorted = customSort
      ? uniqueOptions.sort(customSort)
      : _.sortBy(uniqueOptions, propertyLabel)

    return uniqueOptions.filter(item => item)
  }

  function getSelectedByValue(value) {
    if (value === allValue && allowSelectAll) {
      return _allLabel
    }

    return _.get(
      _.find(optionsItems, item => _.get(item, propertyId) === value),
      propertyLabel,
      ''
    )
  }

  useEffect(() => {
    const items = filterDuplicates(options)
    setOptionsItems(items || [])
  }, [options, value])

  return (
    <>
      {disabled ? (
        <StaticSelect value={getSelectedByValue(value)} />
      ) : (
        <Select
          style={{ minWidth }}
          className={styles.inputStyle}
          showSearch
          placeholder={placeholder ? formatMessage({ id: placeholder }) : undefined}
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
        >
          {allowSelectAll && (
            <Option key={allValue} value={allValue}>
              {_allLabel}
            </Option>
          )}
          {optionsItems.map(item => {
            return customRender ? (
              customRender(item)
            ) : (
              <Option
                key={_.get(item, propertyId)}
                value={_.get(item, propertyId)}
              >
                {`${_.get(item, propertyLabel)}`}
              </Option>
            )
          })}
        </Select>
      )}
    </>
  )
}

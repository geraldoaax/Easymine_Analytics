import React, { memo } from 'react'
import { formatMessage } from 'umi'
import SelectMultipleBase from '@/components/SelectMultipleBase'

const options = [
  //{ label: formatMessage({ id: 'expressions.all' }), value: '' }, // valor vazio igual ao original
  { label: formatMessage({ id: 'expressions.add' }), value: 'INSERT' },
  { label: formatMessage({ id: 'expressions.change' }), value: 'UPDATE' },
  { label: formatMessage({ id: 'expressions.delete' }), value: 'DELETE' },
]

export const SelectActionType = memo(
  ({
    value = [''],
    onChange,
    allowSelectAll = true,
    allowClear = false,
    disabled,
    ...rest
  }) => {
    return (
      <SelectMultipleBase
        style={{ minWidth: 220 }}
        size="default"
        placeholder={formatMessage({ id: 'select.an.option' })}
        optionFilterProp="children"
        filterOption={(input, option) =>
          option.label?.toLowerCase().includes(input.toLowerCase())
        }
        options={options}
        value={value}
        onChange={onChange}
        disabled={disabled}
        allowClear={allowClear}
        allowSelectAll={allowSelectAll}
        optionAllID={''}
        {...rest}
      />
    )
  }
)

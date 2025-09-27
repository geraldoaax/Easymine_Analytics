import React from 'react'
import { Input } from 'antd'
import { StaticSelect } from '../StaticSelect'

export const TextInput = ({
  value,
  onChange,
  showCount,
  maxLength,
  disabled,
  upperCase,
  allowClear = false,
  autoComplete = 'off',
  minWidth = 200,
  width = '100%',
}) => {
  const onChangeInput = e => {
    if (typeof onChange !== 'function') return
    if (!e) return

    e.persist()

    let value = e?.target.value || ''

    if (upperCase) {
      {
        value = value.toUpperCase()
      }
    }
    onChange(value)
  }

  if (disabled) return (
    <div style={{ minWidth, width }}>
      <StaticSelect value={value} />
    </div>
  )

  return (
    <Input
      autoComplete={autoComplete}
      value={value}
      showCount={showCount}
      maxLength={maxLength}
      disabled={disabled}
      allowClear={allowClear}
      style={{ minWidth, width }}
      onChange={onChangeInput}
    />
  )
}

import React, { memo, useEffect } from 'react'
import { Input } from 'antd'
import { formatMessage } from 'umi'
import StringMask from 'string-mask'
import style from './index.less'

function InputNumberJourneyDistance({
  onChange,
  value,
  Placeholder,
  RegisterZeroDistance = true,
}) {
  function onComponentChange(e) {
    const rawValue = e.target.value
      .toString()
      .replace(/^\D+/g, '')
      .replace('.', '')
      .replace(',', '')

    // Se não permitir zero e o valor for zero, não prossegue
    if (!RegisterZeroDistance && rawValue === '0') {
      onChange('') // Ou pode manter o valor anterior
      return
    }

    const mask = new StringMask('###9', { reverse: true })
    const newValue = mask.apply(rawValue)

    onChange(newValue)
  }

  // Validação inicial quando o componente monta
  useEffect(() => {
    if (!RegisterZeroDistance && value === '0') {
      onChange('')
    }
  }, [RegisterZeroDistance, value, onChange])

  return (
    <Input
      defaultValue={RegisterZeroDistance ? 0 : ''}
      min={0}
      max={100000}
      type="text"
      onChange={onComponentChange}
      placeholder={
        Placeholder ||
        formatMessage({
          id: 'activity.label.journeyDistance',
        })
      }
      value={value}
    />
  )
}

export default memo(InputNumberJourneyDistance)

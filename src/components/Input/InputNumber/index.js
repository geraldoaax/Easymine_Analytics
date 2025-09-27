import React from 'react'
import { Button, Row, InputNumber as Input } from 'antd'
import { formatMessage, getLocale } from 'umi'
import styles from './index.less'
import { isNaNumber, isNumber } from '@/utils/mathUtils'
import '@/../css/InputNumber.css'
import { StaticSelect } from '@/components/StaticSelect'

export const INFINITY_VALUE = 1e100

export const isInfinity = value => {
  return value >= INFINITY_VALUE || value <= -INFINITY_VALUE
}

export const formatInfinity = value => {
  if (value >= 1e100) return '∞'
  if (value <= -1e100) return '-∞'
  return value
}

export const parseInfinity = value => {
  if (value === '∞') {
    return INFINITY_VALUE
  }

  if (value === '-∞') {
    return -INFINITY_VALUE
  }

  return isNaNumber(value) ? undefined : parseFloat(value)
}

export const InputNumber = ({
  value,
  onChange,
  name,
  negative,
  decimal,
  showPositiveInfinity,
  showNegativeInfinity,
  showZero,
  disabled,
  containerStyle,
  ...rest
}) => {
  const handleChange = value => {
    onChange && onChange(value)
  }

  const internalFormatter = value => {
    if (isNaNumber(value)) {
      return value
    }

    if (value >= INFINITY_VALUE) {
      return '∞'
    }

    if (value <= -INFINITY_VALUE) {
      return '-∞'
    }

    return value
  }

  const getSelectedValue = value => {
    if (isNumber(value)) {
      return formatInfinity(value)
    }
    return null
  }

  if (disabled) {
    return <StaticSelect {...rest} value={getSelectedValue(value)} center />
  }

  return (
    <Row className={styles.Container} style={containerStyle}>
      {showZero && (
        <Button onClick={() => handleChange(0)} className={styles.Button}>
          0
        </Button>
      )}
      {showNegativeInfinity && (
        <Button
          onClick={() => handleChange(-INFINITY_VALUE)}
          className={styles.Button}
        >
          -∞
        </Button>
      )}
      <Input
        name={name}
        onChange={onChange}
        align="right"
        {...rest}
        className={styles.Input}
        value={value}
        formatter={internalFormatter}
        min={negative ? -INFINITY_VALUE : 0}
        max={INFINITY_VALUE}
        style={{
          color: isInfinity(value) ? '#44d1dd' : undefined,
        }}
      />

      {showPositiveInfinity && (
        <Button
          onClick={() => handleChange(INFINITY_VALUE)}
          className={styles.Button}
        >
          ∞
        </Button>
      )}
    </Row>
  )
}

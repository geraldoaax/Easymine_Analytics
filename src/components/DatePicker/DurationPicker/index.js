import { RetweetOutlined } from '@ant-design/icons'
import { Button, Col, Input, InputNumber, Row, Typography } from 'antd'
import { useState } from 'react'
import Styles from './index.less'

const { Text } = Typography
const Pattern = `((?<h>\\d+)[h|H])?(\\s*(?<m>\\d+)[m|M])?(\\s*(?<s>\\d+)[s|S])?`

const secToFormatted = (sec, scale = 1) => {
  if (isNaN(sec)) return ''
  const _sec = Math.floor(sec * scale)
  const hours = Math.floor(_sec / 3600)
  const minutes = Math.floor((_sec - hours * 3600) / 60)
  const seconds = _sec - hours * 3600 - minutes * 60
  let result = ''
  if (hours > 0) result += `${hours}h `
  if (minutes > 0) result += `${minutes}m `
  if (seconds > 0) result += `${seconds}s`
  return result.trim()
}

const canBeFormatted = value => {
  const match = value.match(Pattern)

  if (!match) {
    return false
  }

  const { h, m, s } = match.groups

  if (!h && !m && !s) {
    return false
  }

  return true
}

const formattedToSec = (formatted, scale = 1) => {
  console.log('formatted', formatted, typeof formatted)

  const match = formatted.match(Pattern)
  if (!match) {
    return 0
  }

  const { h, m, s } = match.groups
  const hours = h ? parseInt(h) : 0
  const minutes = m ? parseInt(m) : 0
  const seconds = s ? parseInt(s) : 0

  return Math.floor((hours * 3600 + minutes * 60 + seconds) / scale)
}

export const DurationPicker = ({
  value,
  onChange,
  unityLabel = 'seconds',
  scaleMultiplierSeconds = 1,
  disabled = false,
}) => {
  const [duration, setDuration] = useState(value || 0)
  const [durationText, setDurationText] = useState(
    secToFormatted(value || 0, scaleMultiplierSeconds)
  )

  const [formatError, setFormatError] = useState(false)

  const [numberMode, setNumberMode] = useState(true)

  const handleChangeText = e => {
    e.persist()
    const value = e.target.value
    setFormatError(!canBeFormatted(value))

    setDurationText(value)
  }

  const handleChange = value => {
    setDuration(value)
    if (typeof onChange === 'function') {
      onChange(Math.floor(value * scaleMultiplierSeconds))
    }
  }

  const handleBlur = () => {
    let value = 0
    if (numberMode) {
      value = duration
      setDurationText(secToFormatted(duration, scaleMultiplierSeconds))
    } else {
      value = formattedToSec(durationText || '0', scaleMultiplierSeconds)
      setDurationText(secToFormatted(value, scaleMultiplierSeconds))
      setDuration(value)
    }

    if (typeof onChange === 'function') {
      onChange(Math.floor(value * scaleMultiplierSeconds))
    }
  }

  const handleToggleMode = () => {
    setNumberMode(prev => {
      if (prev) {
        setDurationText(secToFormatted(duration, scaleMultiplierSeconds))
      } else {
        setDuration(formattedToSec(durationText || '0', scaleMultiplierSeconds))
      }
      return !prev
    })
  }

  return (
    <Col>
      <Row>
        {numberMode ? <Text>{unityLabel}</Text> : <Text>Ex.: 23h 59m 59s</Text>}
      </Row>
      <Row>
        {numberMode ? (
          <InputNumber
            className={Styles.inputNumber}
            value={duration}
            onChange={handleChange}
            disabled={disabled}
          />
        ) : (
          <Input
            className={Styles.inputNumber}
            onChange={handleChangeText}
            value={durationText}
            disabled={disabled}
            onBlur={handleBlur}
            style={
              formatError
                ? {
                    borderColor: 'red',
                    borderStyle: 'solid',
                    borderWidth: '2px',
                  }
                : {}
            }
          />
        )}
        <Button className={Styles.button} onClick={handleToggleMode}>
          <RetweetOutlined className={Styles.changeButton} />
        </Button>
      </Row>
    </Col>
  )
}

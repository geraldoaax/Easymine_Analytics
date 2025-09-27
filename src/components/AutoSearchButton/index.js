import React, { useEffect, useState } from 'react'
import { Button, Typography } from 'antd'
import { formatMessage } from 'umi'
import { ClockCircleOutlined } from '@ant-design/icons'
import styles from './index.less'

const { Text } = Typography

export const AutoSearchButton = ({
  loading,
  disabled,
  onTimeout,
  timeout = 60,
}) => {
  const [enableTimer, setEnableTimer] = useState(false)
  const [second, setSecond] = useState(0)

  const handleClick = () => {
    setEnableTimer(prev => !prev)
    setSecond(0)
  }

  const handleSecond = () => {
    setSecond(sec => {
      if (sec >= timeout) {
        onTimeout && onTimeout()
        return 0
      }
      return sec + 1
    })
    console.log('second', second, timeout)
  }

  useEffect(() => {
    if (!enableTimer) return
    const id = setInterval(handleSecond, 1000)
    return () => clearInterval(id)
  }, [timeout, enableTimer])

  return enableTimer ? (
    <div className={styles.PressedButton} onClick={handleClick}>
      <Text className={styles.Text}>{`${timeout - second}`}</Text>
    </div>
  ) : (
    <Button
      data-test-id="search-button"
      className={styles.Button}
      onClick={handleClick}
      disabled={disabled}
      loading={loading}
      icon={<ClockCircleOutlined />}
    >
      {enableTimer ?? `${timeout - second}`}
    </Button>
  )
}

import React, { useState } from 'react'
import { ReloadOutlined } from '@ant-design/icons'
import styles from './index.less'

const COOL_DOWN_TIME = 30000 // 30 seconds

export const ReloadButton = ({ url, onClick, ...props }) => {
  const [enable, setEnable] = useState(true)

  const handleClick = async () => {
    setEnable(false)
    onClick && onClick()
    setTimeout(() => {
      setEnable(true)
    }, COOL_DOWN_TIME)
  }

  return (
    <ReloadOutlined
      {...props}
      className={enable ? styles.reloadIcon : styles.reloadIconDisabled}
      onClick={enable ? handleClick : null}
    />
  )
}

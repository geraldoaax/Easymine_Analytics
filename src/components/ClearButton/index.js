import React from 'react'
import { Button } from 'antd'
import { formatMessage } from 'umi'
import { ClearOutlined } from '@ant-design/icons'
import styles from './index.less'

export const ClearButton = ({ loading, disabled, onClick, ...props }) => {
  return (
    <Button
      data-test-id="clear-button"
      className={styles.Button}
      onClick={onClick}
      disabled={disabled}
      loading={loading}
      icon={<ClearOutlined />}
      {...props}
    >
      {formatMessage({ id: 'button.Reset' })}
    </Button>
  )
}



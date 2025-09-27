import React from 'react'
import { Button } from 'antd'
import { formatMessage } from 'umi'
import { RedoOutlined } from '@ant-design/icons'
import styles from './index.less'

export const RefreshButton = ({ loading, disabled, onClick, ...props }) => {
  return (
    <Button
      data-test-id="search-button"
      className={styles.Button}
      onClick={onClick}
      disabled={disabled}
      loading={loading}
      icon={<RedoOutlined />}
      {...props}
    >
      {formatMessage({ id: 'expressions.refresh' })}
    </Button>
  )
}

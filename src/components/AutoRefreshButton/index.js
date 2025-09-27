import React from 'react'
import { Button, Tooltip } from 'antd'
import { SyncOutlined } from '@ant-design/icons'
import { formatMessage } from 'umi'
import styles from './index.less'

export const AutoRefreshButton = ({
  loading,
  disabled,
  onClick,
  autoRefresh,
  ...props
}) => {
  return (
    <Tooltip
      className={styles.Margin}
      title={formatMessage({ id: 'button.Refresh30' })}
    >
      <Button
        data-test-id="auto-refresh-button"
        className={styles.Button}
        style={
          autoRefresh ? { background: '#fffafa' } : { background: '#2c2e41' }
        }
        onClick={onClick}
        disabled={disabled}
        loading={loading}
        icon={<SyncOutlined />}
        {...props}
      />
    </Tooltip>
  )
}

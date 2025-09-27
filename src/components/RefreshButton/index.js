import React from 'react'
import { Button, Tooltip } from 'antd'
import { formatMessage } from 'umi'
import { MonitorOutlined } from '@ant-design/icons'
import styles from './index.less'

export const RefreshButton = ({ loading, disabled, onClick, ...props }) => {
  return (
    <Tooltip
      className={styles.Margin}
      title={formatMessage({ id: 'button.Search' })}
    >
      <Button
        data-test-id="refresh-button"
        className={styles.Button}
        style={{ background: '#2c2e41' }}
        onClick={onClick}
        disabled={disabled}
        loading={loading}
        icon={<MonitorOutlined />}
        {...props}
      />
    </Tooltip>
  )
}

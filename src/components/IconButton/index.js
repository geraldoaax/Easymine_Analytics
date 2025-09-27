import React from 'react'
import { Button } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'

export const IconButton = ({ titleId, title, Icon, loading, disabled, onClick, ...props }) => {
  return (
    <Button
      data-test-id={props['data-test-id'] || 'button'}
      className={styles.Button}
      onClick={onClick}
      disabled={disabled}
      loading={loading}
      icon={<Icon />}
      {...props}
    >
      {title ? title : formatMessage({ id: titleId })}
    </Button>
  )
}



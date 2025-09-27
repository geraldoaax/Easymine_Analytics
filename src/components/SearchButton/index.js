import React from 'react'
import { Button, Tooltip } from 'antd'
import { formatMessage } from 'umi'
import { CheckOutlined, PicCenterOutlined } from '@ant-design/icons'
import styles from './index.less'

export const SearchButton = ({ loading, disabled, onClick, ...props }) => {
  return (
    <Button
      data-test-id="search-button"
      className={styles.Button}
      onClick={onClick}
      disabled={disabled}
      loading={loading}
      icon={<CheckOutlined />}
      {...props}
    >
      {formatMessage({ id: 'button.Search' })}
    </Button>
  )
}

export const OptionButton = ({
  loading,
  disabled = false,
  onClick,
  ...props
}) => {
  return (
    <Tooltip
      className={styles.Margin}
      title={formatMessage({ id: 'production.tabs.actionArea.button' })}
    >
      <Button
        data-test-id="search-button"
        className={styles.Button}
        onClick={onClick}
        disabled={disabled}
        loading={loading}
        icon={<PicCenterOutlined />}
        {...props}
      />
    </Tooltip>
  )
}

//

import React from 'react'
import { Row, Typography, Spin } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'

const { Text } = Typography

export const LoadingInfo = ({ loading }) => {
  if (!loading) return null

  return (
    <Row className={styles.Margin} data-test-id="loading">
      <Spin className={styles.Spin} />
      <Text strong type="warning">
        {formatMessage({ id: 'report.loading' })}
      </Text>
    </Row>
  )
}

import React from 'react'
import { formatMessage } from 'umi'
import { Typography } from 'antd'
import styles from './index.less'

const { Text } = Typography

export const Header = ({ tag, cycloId }) => {
  return (
    <div className={styles.container}>
      <Text className={styles.label}>
        {formatMessage({ id: 'field.tag' })}:
      </Text>
      <Text strong className={styles.value}>
        {tag}
      </Text>
      <div className={styles.space} />
      <Text className={styles.label}>
        {formatMessage({ id: 'field.detailCycle.CicloID' })}:
      </Text>
      <Text strong copyable className={styles.value}>
        {cycloId}
      </Text>
    </div>
  )
}

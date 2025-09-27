import React, { memo } from 'react'
import { Tabs } from 'antd'
import styles from './index.less'

function BaseStructure({ children, title }) {
  return (
    <div>
      <h1>{title}</h1>
      <div className={styles.container}>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  )
}

export default memo(BaseStructure)

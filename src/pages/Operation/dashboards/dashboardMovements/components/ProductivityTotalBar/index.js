import React from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'

function ProductivityTotalBar({ value }) {
  return (
    <div className={styles.totalBar}>
      <div className={styles.bar}>
        <p>{value}</p>
      </div>
      <p className={styles.label}>
        {formatMessage({ id: 'dashboard.movements.accumulated' })}
      </p>
    </div>
  )
}

export default ProductivityTotalBar

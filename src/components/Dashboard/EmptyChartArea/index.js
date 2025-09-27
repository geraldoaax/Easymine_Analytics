import React, { memo } from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'

function EmptyChartArea({ customLabel }) {
  return (
    <div className={styles.emptyChartArea}>
      <div className={styles.content}>
        <p>
          {customLabel ||
            formatMessage({ id: 'dashboard.filter.emptyChartArea.text' })}
        </p>
        <img src={'/images/dashboard/dashboardwaiting.png'} />
      </div>
    </div>
  )
}

export default memo(EmptyChartArea)

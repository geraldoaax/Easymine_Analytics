import React from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'

function CycleTimeCard({ value }) {
  if (!value) return <></>
  return (
    <div className={styles.cycleTime}>
      <p>{formatMessage({ id: 'dashboard.equipament.cycles.timeCycle' })}:</p>
      <span>
        {value} {'(min)'}
      </span>
    </div>
  )
}

export default CycleTimeCard

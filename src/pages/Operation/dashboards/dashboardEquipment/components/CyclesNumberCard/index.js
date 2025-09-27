import React from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'

function CyclesNumberCard({ desc, quantity, tonPerHour }) {
  return (
    <div className={styles.cardcontent}>
      <p>{desc}</p>
      <span>{quantity}</span>
      <p>{formatMessage({ id: 'dashboard.equipament.gauge.empty' })}:</p>
      <span>{tonPerHour} t/h</span>
    </div>
  )
}

export function CyclesNumberCardGroup({ cardList }) {
  return (
    <div className={styles.cardgroup}>
      {cardList?.map((item, index) => (
        <CyclesNumberCard key={`cyclesNumberCard=${index}`} {...item} />
      ))}
    </div>
  )
}

export default CyclesNumberCard

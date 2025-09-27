import React from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'

function MaterialCyclesNumberCard({ desc, value }) {
  return (
    <div className={styles.cardcontent}>
      <p>
        {formatMessage({ id: 'dashboard.equipament.cycles.materialCycles' })}:
      </p>
      <h4>{desc}</h4>
      <span>{value}</span>
    </div>
  )
}

export function MaterialCyclesNumberCardGroup({ cardList }) {
  return (
    <div className={styles.cardgroup}>
      {cardList?.map((item, index) => (
        <MaterialCyclesNumberCard
          key={`materialCyclesNumbers=${index}`}
          {...item}
        />
      ))}
    </div>
  )
}

export default MaterialCyclesNumberCard

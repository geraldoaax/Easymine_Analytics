import React from 'react'

import styles from './index.less'

function EquipmentsCard({ value, desc }) {
  return (
    <div className={styles.equipmentsCard}>
      <h4>{value}</h4>
      <p>{desc}</p>
    </div>
  )
}

export function EquipmentsCardGroup({ cardList }) {
  return (
    <div className={styles.equipmentsCardsGroup}>
      {cardList?.map((item, index) => (
        <EquipmentsCard key={`equipmentsCard-${index}`} {...item} />
      ))}
    </div>
  )
}

export default EquipmentsCard

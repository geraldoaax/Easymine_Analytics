import React from 'react'
import { formatMessage } from 'umi'
import AntGaugeChart from '@/components/Dashboard/Charts/AntGaugeChart'

import styles from './index.less'

function CycleGauge({
  desc,
  emptySpeed,
  fullSpeed,
  emptyCycleTime,
  fullCycleTime,
}) {
  return (
    <div className={styles.cycleItem}>
      <h4>{desc}</h4>
      <div className={styles.cycleChart}>
        <AntGaugeChart
          label={formatMessage({ id: 'dashboard.equipament.gauge.full' })}
          value={fullSpeed.value}
          valuePercent={fullSpeed.percent}
          posFix="km/h"
          height={100}
        />
        <AntGaugeChart
          label={formatMessage({ id: 'dashboard.equipament.gauge.empty' })}
          value={emptySpeed.value}
          valuePercent={emptySpeed.percent}
          posFix="km/h"
          height={100}
        />
      </div>
      <p>
        {formatMessage({ id: 'dashboard.equipament.gauge.emptyCycleTime' })}:{' '}
        {emptyCycleTime}{' '}
        {formatMessage({ id: 'dashboard.equipament.gauge.time' })}
      </p>
      <p>
        {formatMessage({ id: 'dashboard.equipament.gauge.fullCycleTime' })}:{' '}
        {fullCycleTime}{' '}
        {formatMessage({ id: 'dashboard.equipament.gauge.time' })}
      </p>
    </div>
  )
}

export function CycleGaugeGroup({ gaugeList }) {
  return (
    <div className={styles.cycleArea}>
      {gaugeList?.map((item, index) => (
        <CycleGauge key={`cycleGauge-${index}`} {...item} />
      ))}
    </div>
  )
}

export default CycleGauge

import React, { useEffect, useState } from 'react'
import { Liquid } from '@ant-design/plots'

import styles from './index.less'

function AntLiquidChart({ label, value = 0, valuePercent = 0 }) {
  const config = {
    percent: valuePercent || value / 100,
    outline: {
      border: 2,
    },
    wave: {
      length: 128,
    },
  }
  return (
    <div className={styles.antLiquidChart}>
      <span>{label}</span>
      <div className={styles.chart}>
        <Liquid {...config} />
      </div>
    </div>
  )
}

export default AntLiquidChart

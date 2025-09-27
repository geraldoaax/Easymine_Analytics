import React from 'react'
import { formatMessage } from 'umi'
import { formatNumber } from '@/pages/Operation/dashboards/dashboardOperationalEfficiency/utils'
import styles from './index.less'

const percentualColors = [
  '#ee2b00',
  '#397a4f',
  '#e19b0d',
  '#1890ff',
  '#722ed1',
  '#eb2f96',
  '#fa541c',
  '#a0d911',
  '#fa8c16',
  '#2f54eb',
  '#eb2f96',
  '#13c2c2',
]

function ProgressBar({ colorIndex = 0, valuePercent = 0, valueMinutes = 0 }) {
  return (
    <div className={styles.progressBar}>
      <div className={styles.progressBarValue}>
        <span>
          {formatNumber(valueMinutes)}
          {formatMessage({ id: 'operationalEfficiency.field.min' })}
        </span>
      </div>
      <div
        className={styles.progressBarStatus}
        style={{
          width: `${valuePercent}%`,
          backgroundColor:
            percentualColors[
              colorIndex > percentualColors.length - 1
                ? Math.floor(Math.random() * percentualColors.length)
                : colorIndex
            ],
        }}
      />
    </div>
  )
}

export default ProgressBar

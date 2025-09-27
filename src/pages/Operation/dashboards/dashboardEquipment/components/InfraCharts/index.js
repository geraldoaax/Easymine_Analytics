import { useContext } from 'react'
import { Spin } from 'antd'

import EmptyChartArea from '@/components/Dashboard/EmptyChartArea'
import OperatingIndicesArea from '../OperatingIndicesArea'

import { EquipmentContext } from '../../contexts/EquipmentContext'
import styles from './index.less'

function InfraCharts() {
  const appContext = useContext(EquipmentContext)
  const { operationalIndex, causesOfDelay } = appContext.infraData

  if (!operationalIndex) return <EmptyChartArea />

  return (
    <div className={styles.container}>
      {appContext.loading && (
        <div className={styles.loading}>
          <Spin size="large" />
        </div>
      )}
      <OperatingIndicesArea
        causesOfDelay={causesOfDelay}
        operationalIndex={operationalIndex}
      />
    </div>
  )
}

export default InfraCharts

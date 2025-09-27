import React, { useContext } from 'react'
import { formatMessage } from 'umi'
import { Spin } from 'antd'

import ChartContainer from '@/components/Dashboard/ChartContainer'
import EmptyChartArea from '@/components/Dashboard/EmptyChartArea'

import { OperationalEfficiencyContext } from '../../contexts/OperationalEfficiencyContext'

import MachineInfo from './components/MachineInfo'
import TopReasons from './components/TopReasons'

import styles from './index.less'

function Charts() {
  const appContext = useContext(OperationalEfficiencyContext)
  const { data, loading } = appContext

  if (!data) return <EmptyChartArea customLabel=" " />

  return (
    <div className={styles.container}>
      {loading && (
        <div className={styles.loading}>
          <Spin size="large" />
        </div>
      )}
      <ChartContainer
        title={formatMessage({
          id: 'operationalEfficiency.mining.front.control',
        })}
        isEmptyComponent={!data}
      >
        <MachineInfo InfoMaquinasCarga={data.InfoMaquinasCarga} />
      </ChartContainer>

      <div className={styles.chartsAreaRow}>
        <ChartContainer
          title={formatMessage({
            id: 'operationalEfficiency.main.loss.reasons',
          }).toUpperCase()}
          isEmptyComponent={!data}
        >
          <TopReasons reasons={data.PrincipaisMotivosPerdas} />
        </ChartContainer>
        <ChartContainer
          title={formatMessage({
            id: 'operationalEfficiency.main.operation.delay.reasons',
          }).toUpperCase()}
          isEmptyComponent={!data}
        >
          <TopReasons reasons={data.PrincipaisMotivosAtrasos} />
        </ChartContainer>
      </div>
    </div>
  )
}

export default Charts

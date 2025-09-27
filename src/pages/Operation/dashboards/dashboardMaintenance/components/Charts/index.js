import React, { useContext } from 'react'
import { formatMessage } from 'umi'
import { Spin } from 'antd'
import styles from './index.less'

import AntBarChart from '@/components/Dashboard/Charts/AntBarChart'
import AntColumnChart from '@/components/Dashboard/Charts/AntColumnChart'
import ChartContainer from '@/components/Dashboard/ChartContainer'
import EmptyChartArea from '@/components/Dashboard/EmptyChartArea'

import { MaintenanceContext } from '../../contexts/MaintenanceContext'

function Charts() {
  const appContext = useContext(MaintenanceContext)
  const { data, loading } = appContext

  if (!data) return <EmptyChartArea />

  const {
    MTBFMTTR_EquipmentClassification,
    MTBFMTTR_EquipmentTypes,
    GreaterReliabilityEquipments_MTBF,
    GreaterRepairTimeEquipments_MTTR,
  } = data

  function flatMapMTTR_MTBF(item) {
    return [
      {
        label: item.desc,
        value: item.MTBF,
        type: 'MTBF',
      },
      {
        label: item.desc,
        value: item.MTTR,
        type: 'MTTR',
      },
    ]
  }

  return (
    <div className={styles.container}>
      {loading && (
        <div className={styles.loading}>
          <Spin size="large" />
        </div>
      )}
      <ChartContainer
        title={formatMessage({
          id: 'dashboard.maintenance.equipamentClassification',
        })}
        isEmptyComponent={!MTBFMTTR_EquipmentClassification?.length}
      >
        <AntColumnChart
          data={Array.from(MTBFMTTR_EquipmentClassification).flatMap(
            flatMapMTTR_MTBF
          )}
          isGroup
          seriesField="type"
        />
      </ChartContainer>
      <ChartContainer
        title={formatMessage({
          id: 'dashboard.maintenance.equipamentLessReliability',
        })}
        isEmptyComponent={!GreaterReliabilityEquipments_MTBF?.length}
      >
        <AntBarChart
          data={GreaterReliabilityEquipments_MTBF}
          xField="value"
          yField="equipmentName"
          labelPosition="right"
          meta={{
            value: {
              alias: 'MTBF',
            },
          }}
          hideLegend
        />
      </ChartContainer>
      <ChartContainer
        title={formatMessage({
          id: 'dashboard.maintenance.equipamentType',
        })}
        isEmptyComponent={!MTBFMTTR_EquipmentTypes?.length}
      >
        <AntColumnChart
          data={Array.from(MTBFMTTR_EquipmentTypes).flatMap(flatMapMTTR_MTBF)}
          isGroup
          seriesField={'type'}
        />
      </ChartContainer>
      <ChartContainer
        title={formatMessage({
          id: 'dashboard.maintenance.equipamentShorterRepairTime',
        })}
        isEmptyComponent={!GreaterRepairTimeEquipments_MTTR?.length}
      >
        <AntBarChart
          data={GreaterRepairTimeEquipments_MTTR}
          xField="value"
          yField="equipmentName"
          labelPosition="right"
          meta={{
            value: {
              alias: 'MTTR',
            },
          }}
          hideLegend
        />
      </ChartContainer>
    </div>
  )
}

export default Charts

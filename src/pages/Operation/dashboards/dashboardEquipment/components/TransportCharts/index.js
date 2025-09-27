import { useContext } from 'react'
import { formatMessage } from 'umi'
import { Spin } from 'antd'

import EmptyChartArea from '@/components/Dashboard/EmptyChartArea'
import ChartContainer from '@/components/Dashboard/ChartContainer'
import AntGaugeChart from '@/components/Dashboard/Charts/AntGaugeChart'
import AntBarChart from '@/components/Dashboard/Charts/AntBarChart'
import AntColumnChart from '@/components/Dashboard/Charts/AntColumnChart'

import OperatingIndicesArea from '../OperatingIndicesArea'
import { CycleGaugeGroup } from '../CycleGauge'
import CycleTimeCard from '../CycleTimeCard'
import { CyclesNumberCardGroup } from '../CyclesNumberCard'
import { MaterialCyclesNumberCardGroup } from '../MaterialCyclesNumberCard'

import { EquipmentContext } from '../../contexts/EquipmentContext'
import styles from './index.less'

function TransportCharts() {
  const appContext = useContext(EquipmentContext)
  const {
    operationalIndex,
    causesOfDelay,
    averageTimeAndSpeed,
    cyclesBySpecification,
    avgDmtByMaterial,
    tonsByMaterial,
    tripsByEquipments,
    tonsByEquipments,
  } = appContext.transportData

  if (!operationalIndex) return <EmptyChartArea />

  const labelTrips = formatMessage({ id: 'appointments.label.travels' })
  const labelTons = formatMessage({ id: 'field.tons' })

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
      <ChartContainer
        title={formatMessage({
          id: 'dashboard.equipament.transport.movimentation',
        })}
        titleAlign="center"
      >
        <ChartContainer
          hide={
            !averageTimeAndSpeed?.byMaterial?.length > 0 ||
            !averageTimeAndSpeed?.cycleTime
          }
        >
          <div className={styles.cycleContent}>
            <CycleGaugeGroup gaugeList={averageTimeAndSpeed?.byMaterial} />
            <CycleTimeCard value={averageTimeAndSpeed?.cycleTime} />
          </div>
        </ChartContainer>
      </ChartContainer>
      <ChartContainer
        hide={!operationalIndex.productionRhythmByFleet?.length > 0}
      >
        <CyclesNumberCardGroup
          cardList={operationalIndex.productionRhythmByFleet}
        />
      </ChartContainer>
      <ChartContainer
        title={formatMessage({
          id: 'dashboard.equipament.transport.materialCyclesNumbers',
        })}
        titleAlign="center"
        isEmptyComponent={!cyclesBySpecification?.length}
      >
        <MaterialCyclesNumberCardGroup cardList={cyclesBySpecification} />
      </ChartContainer>
      <ChartContainer
        title={formatMessage({
          id: 'dashboard.equipament.transport.dmtAverage',
        })}
        titleAlign="center"
        isEmptyComponent={!avgDmtByMaterial.length}
      >
        <div className={styles.dmtChartGrid}>
          {avgDmtByMaterial?.map((item, index) => (
            <div className={styles.dmtChartGridItem}>
              <AntGaugeChart
                key={`dmtGaugeChart-${index}`}
                label={item.desc}
                value={item.value}
                valuePercent={item.percent}
                posFix="km"
                height={100}
              />
            </div>
          ))}
        </div>
      </ChartContainer>
      <ChartContainer
        title={formatMessage({
          id: 'dashboard.equipament.transport.movementByActivity',
        })}
        titleAlign="center"
        isEmptyComponent={!tonsByMaterial.length}
      >
        <AntBarChart
          data={tonsByMaterial.map(item => ({
            ...item,
            [labelTons]: item.value,
          }))}
          xField={labelTons}
          yField={'desc'}
          labelPosition="right"
        />
      </ChartContainer>
      <ChartContainer
        title={formatMessage({
          id: 'dashboard.equipament.transport.tripsPerEquipments',
        })}
        titleAlign="center"
        isEmptyComponent={!tripsByEquipments?.length}
      >
        <AntColumnChart
          data={tripsByEquipments.map(item => ({
            ...item,
            [labelTrips]: item.value,
          }))}
          yField={labelTrips}
          xField="desc"
          labelPosition="middle"
          columnWidth={40}
          horizontalSlider
        />
      </ChartContainer>
      <ChartContainer
        title={formatMessage({
          id: 'dashboard.equipament.transport.tonsPerEquipments',
        })}
        titleAlign="center"
        isEmptyComponent={!tonsByEquipments?.length}
      >
        <AntColumnChart
          data={tonsByEquipments.map(item => ({
            ...item,
            [labelTons]: item.value,
          }))}
          yField={labelTons}
          xField="desc"
          labelPosition="center"
          columnWidth={80}
          horizontalSlider
        />
      </ChartContainer>
    </div>
  )
}

export default TransportCharts

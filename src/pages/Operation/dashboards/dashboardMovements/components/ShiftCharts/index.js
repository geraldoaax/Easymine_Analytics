import React, { useContext, useMemo } from 'react'
import { formatMessage } from 'umi'
import { Spin } from 'antd'

import AntColumnChart from '@/components/Dashboard/Charts/AntColumnChart'
import ChartContainer from '@/components/Dashboard/ChartContainer'
import EmptyChartArea from '@/components/Dashboard/EmptyChartArea'
import ProductivityTotalBar from '../ProductivityTotalBar'

import { MovementsContext } from '../../contexts/MovementsContext'
import styles from './index.less'

const classificationLabels = {
  21: formatMessage({ id: 'dashboard.infrastructure.equipment' }),
  22: formatMessage({ id: 'dashboard.loading.equipment' }),
  23: formatMessage({ id: 'dashboard.support.equipment' }),
  24: formatMessage({ id: 'dashboard.transport.equipment' }),
  30: formatMessage({ id: 'dashboard.dismantling.equipment' }),
}

function ShiftCharts() {
  const appContext = useContext(MovementsContext)
  const { shiftData, loading, formatDate, shiftFilterData } = appContext

  if (!shiftData) return <EmptyChartArea />

  const capitalizeFirstLetter = str => {
    return (
      String(str)
        .trim()
        .charAt(0)
        .toUpperCase() +
      String(str)
        .slice(1)
        .toLowerCase()
    )
  }

  const equipments = useMemo(() => {
    const { specifications, classification } = shiftData.equipments

    const equipmentsSpecifications = specifications.map(item => ({
      ...item,
      desc: `${formatMessage({ id: 'dashboard.trucks.label' })} ${String(
        item.desc
      ).toLowerCase()}`,
    }))

    const equipmentsClassification = classification.map(item => ({
      ...item,
      desc: classificationLabels[item.id] || capitalizeFirstLetter(item.desc),
    }))

    return [...equipmentsSpecifications, ...equipmentsClassification]
  }, [shiftData.equipments.specifications, shiftData.equipments.classification])

  const labels = useMemo(() => {
    return shiftFilterData.map(item => ({
      id: item.id,
      name: item.desc,
    }))
  }, [shiftFilterData])

  return (
    <div className={styles.container}>
      {loading && (
        <div className={styles.loading}>
          <Spin size="large" />
        </div>
      )}
      <div className={styles.travelGrid}>
        <ChartContainer
          title={formatMessage({
            id: 'dashboard.movements.shift.movementByTurn',
          })}
          isEmptyComponent={!shiftData.movementByTurn?.length > 0}
        >
          <AntColumnChart
            columnBackgroundColor={'rgba(0,0,0,0.1)'}
            data={shiftData.movementByTurn.map(item => ({
              ...item,
              date: formatDate(item.date),
            }))}
            isStack
            xField={'date'}
            yField={'value'}
            seriesField={'desc'}
            legendPosition="bottom-left"
            columnWidth={50}
            hideLabels
            rotate
            horizontalSlider
            labels={labels}
          />
        </ChartContainer>
        <ChartContainer
          title={formatMessage({
            id: 'dashboard.movements.shift.tripsPerTurn',
          })}
          isEmptyComponent={!shiftData.trips?.length > 0}
        >
          <AntColumnChart
            columnBackgroundColor={'rgba(0,0,0,0.1)'}
            data={shiftData.trips}
            isGroup
            xField={'desc'}
            yField={'value'}
            seriesField={'desc'}
            labelPosition="middle"
            legendPosition="bottom"
            labels={labels}
          />
        </ChartContainer>
      </div>
      <ChartContainer
        title={formatMessage({
          id: 'dashboard.movements.shift.turnEquipments',
        })}
        isEmptyComponent={!equipments.length > 0}
      >
        <div className={styles.equipamentCardsGrid}>
          {equipments?.map((item, index) => (
            <div key={`turnEquipment-${index}`}>
              <h4>{item.value}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </ChartContainer>
      <div className={styles.statisticsGrid}>
        <ChartContainer
          title={formatMessage({
            id: 'dashboard.movements.shift.massInTonByTurn',
          })}
          isEmptyComponent={!shiftData?.massInTon.dataPerTurn.length}
          hide={!shiftData}
        >
          <div className={styles.row}>
            <ProductivityTotalBar value={shiftData.massInTon.total} />
            <AntColumnChart
              columnBackgroundColor={'rgba(0,0,0,0.1)'}
              data={shiftData.massInTon.dataPerTurn}
              xField={'desc'}
              yField={'value'}
              seriesField={'desc'}
              legendPosition="bottom"
              isGroup
              rotate
              columnWidth={30}
              labels={labels}
            />
          </div>
        </ChartContainer>
        <ChartContainer
          title={formatMessage({
            id: 'dashboard.movements.shift.productivityTotal',
          })}
          hide={!shiftData}
          isEmptyComponent={!shiftData.productivity.dataPerTurn.length}
        >
          <div className={styles.row}>
            <ProductivityTotalBar value={shiftData.productivity.total} />
            <AntColumnChart
              columnBackgroundColor={'rgba(0,0,0,0.1)'}
              data={shiftData.productivity.dataPerTurn}
              xField={'desc'}
              yField={'value'}
              seriesField={'desc'}
              legendPosition="bottom"
              isGroup
              rotate
              columnWidth={30}
              labels={labels}
            />
          </div>
        </ChartContainer>
        <ChartContainer
          title={formatMessage({
            id: 'dashboard.movements.shift.effectiveProductivityTotal',
          })}
          hide={!shiftData}
          isEmptyComponent={
            !shiftData?.effectiveProductivity.dataPerTurn?.length
          }
        >
          <div className={styles.row}>
            <ProductivityTotalBar
              value={shiftData.effectiveProductivity.total}
            />
            <AntColumnChart
              columnBackgroundColor={'rgba(0,0,0,0.1)'}
              data={shiftData.effectiveProductivity.dataPerTurn}
              xField={'desc'}
              yField={'value'}
              seriesField={'desc'}
              legendPosition="bottom"
              isGroup
              rotate
              columnWidth={30}
              labels={labels}
            />
          </div>
        </ChartContainer>
      </div>
    </div>
  )
}

export default ShiftCharts

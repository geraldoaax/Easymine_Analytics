import React, { useContext } from 'react'
import { Spin } from 'antd'
import { formatMessage } from 'umi'

import AntColumnChart from '@/components/Dashboard/Charts/AntColumnChart'
import ChartContainer from '@/components/Dashboard/ChartContainer'
import EmptyChartArea from '@/components/Dashboard/EmptyChartArea'

import { MovementsContext } from '../../contexts/MovementsContext'

import styles from './index.less'

function MensalCharts() {
  const appContext = useContext(MovementsContext)
  const { monthlyData, loading, formatDate } = appContext

  if (!monthlyData) return <EmptyChartArea />
  return (
    <div className={styles.container}>
      {loading && (
        <div className={styles.loading}>
          <Spin size="large" />
        </div>
      )}
      <ChartContainer
        headerComponent={<AccumulatedBox value={monthlyData.accumulated} />}
        title={
          monthlyData?.daily.length
            ? formatMessage(
                { id: 'dashboard.movements.monthly.interval' },
                {
                  dateStart: formatDate(monthlyData.daily[0].date),
                  dateEnd: formatDate(
                    monthlyData.daily[monthlyData.daily?.length - 1].date
                  ),
                }
              )
            : ''
        }
        isEmptyComponent={!monthlyData.daily?.length > 0}
      >
        <AntColumnChart
          columnBackgroundColor={'rgba(0,0,0,0.1)'}
          data={monthlyData.daily.map(item => ({
            [formatMessage({ id: 'field.value' })]: item.value,
            date: formatDate(item.date),
          }))}
          isStack={false}
          xField={'date'}
          yField={formatMessage({ id: 'field.value' })}
          columnWidth={50}
          rotate
          horizontalSlider
        />
      </ChartContainer>
    </div>
  )
}

function AccumulatedBox({ value }) {
  if (!value) return <></>
  return (
    <div className={styles.accumulatedBox}>
      <p>
        {formatMessage({ id: 'dashboard.movements.accumulated' })}{' '}
        <b>{value}</b>
      </p>
    </div>
  )
}

export default MensalCharts

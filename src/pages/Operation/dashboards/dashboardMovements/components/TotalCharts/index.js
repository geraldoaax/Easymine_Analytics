import React, { useContext } from 'react'
import { Spin } from 'antd'
import { formatMessage } from 'umi'

import AntColumnChart from '@/components/Dashboard/Charts/AntColumnChart'
import AntGaugeChart from '@/components/Dashboard/Charts/AntGaugeChart'
import ChartContainer from '@/components/Dashboard/ChartContainer'
import EmptyChartArea from '@/components/Dashboard/EmptyChartArea'

import { MovementsContext } from '../../contexts/MovementsContext'
import { formatDate, getDefaultDateFormat } from '@/utils/report/tableUtils'

import styles from './index.less'

function TotalCharts() {
  const appContext = useContext(MovementsContext)
  const { totalData, loading, formatDate } = appContext

  if (!totalData) return <EmptyChartArea />

  return (
    <>
      <div className={styles.container}>
        {loading && (
          <div className={styles.loading}>
            <Spin size="large" />
          </div>
        )}
        <ChartContainer
          title={formatMessage({
            id: 'dashboard.movements.total.movementBySpecification',
          })}
          isEmptyComponent={!totalData.movementBySpecification?.length > 0}
        >
          <div className={styles.gaugeChartGrid}>
            {totalData.movementBySpecification?.map((item, index) => (
              <div className={styles.gaugeChartGridItem}>
                <AntGaugeChart
                  key={`gaugeChart-${index}`}
                  label={item.desc}
                  value={item.value}
                  valuePercent={item.percentage}
                  posFix="ton"
                />
              </div>
            ))}
          </div>
        </ChartContainer>

        <ChartContainer
          title={formatMessage({
            id: 'dashboard.movements.total.movementByMaterial',
          })}
          isEmptyComponent={!totalData.movementByMaterial?.length > 0}
        >
          <AntColumnChart
            columnBackgroundColor={'rgba(0,0,0,0.1)'}
            data={totalData.movementByMaterial.map(item => ({
              label: formatDate(item.date),
              value: item.value,
              type: item.desc,
            }))}
            isStack
            legendPosition="bottom-left"
            seriesField={'type'}
            columnWidth={40}
            labelPosition={'middle'}
            rotate={0}
            hideLabels={true}
            maxColumnWidth={20}
            horizontalSlider
          />
        </ChartContainer>
      </div>
    </>
  )
}

export default TotalCharts

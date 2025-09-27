import React from 'react'
import { getLocale, formatMessage } from 'umi'
import { Column } from '@ant-design/plots'
import { ChartNoData } from '../ChartNoData'
import styles from './index.less'

const TopProductivityLoadingMachine = ({ data = [], itemClass }) => {
  return (
    <section className={styles.container + ' ' + itemClass}>
      <h1 className={styles.title}>
        {formatMessage({
          id: 'productionOperationalScenario.topProductivityLoadingMachine',
        })}
      </h1>
      {data.filter(item => item.PDH > 0).length ? (
        <Column
          data={data.filter(item => item.PDH > 0)}
          style={{ width: '100%', height: '380px' }}
          meta={{
            PDH: {
              alias: 't/h',
              formatter: v =>
                Intl.NumberFormat(getLocale(), {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }).format(v),
            },
          }}
          yAxis={{
            label: false,
            grid: {
              line: false,
            },
            title: {
              text: ' ',
            },
          }}
          xAxis={{
            line: false,
            grid: {
              line: false,
            },
            title: {
              text: ' ',
            },
          }}
          xField="Equipamento"
          yField="PDH"
          legend={false}
          color="#00a854"
          label={{
            position: 'middle',
            style: {
              fill: '#fff',
              fontWeight: 600,
              fontSize: 11,
            },
          }}
        />
      ) : (
        <ChartNoData />
      )}
    </section>
  )
}

export default TopProductivityLoadingMachine

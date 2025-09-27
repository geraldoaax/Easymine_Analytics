import React from 'react'
import { getLocale, formatMessage } from 'umi'
import { Bar } from '@ant-design/plots'
import { ChartNoData } from '../ChartNoData'
import styles from './index.less'

const ProductivityByEquipmentModel = ({ data = [], itemClass }) => {
  return (
    <section className={styles.container + ' ' + itemClass}>
      <h1 className={styles.title}>
        {formatMessage({
          id: 'productionOperationalScenario.productivityByEquipmentModel',
        })}
      </h1>
      <div className={styles.chartContainer}>
        {data.filter(item => item.PDH > 0).length ? (
          <Bar
            data={data.filter(item => item.PDH > 0)}
            style={{ width: '100%', height: '300px' }}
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
            xAxis={{
              grid: {
                line: false,
              },
              title: {
                text: ' ',
              },
            }}
            label={{
              position: 'middle',
              offsetX: 15,
              style: {
                fill: '#fff',
                fontWeight: 600,
                fontSize: 11,
              },
            }}
            xField="PDH"
            yField="Frota"
            legend={false}
            color="#a80051"
          />
        ) : (
          <ChartNoData />
        )}
      </div>
    </section>
  )
}

export default ProductivityByEquipmentModel

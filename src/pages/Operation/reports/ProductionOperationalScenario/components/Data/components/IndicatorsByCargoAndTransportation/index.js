import React, { useMemo } from 'react'
import { formatMessage } from 'umi'
import { Column } from '@ant-design/plots'
import { ChartNoData } from '../ChartNoData'
import styles from './index.less'

const IndicatorsByCargoAndTransportation = ({
  data = [],
  itemClass,
  grid2,
}) => {
  const dataChart = useMemo(() => {
    const loadData = data.filter(item => item.EquipamentoClassificacaoID === 22)
    const transportData = data.filter(
      item => item.EquipamentoClassificacaoID === 24
    )

    return [
      {
        title: formatMessage({ id: 'productionOperationalScenario.df.load' }),
        data: loadData.map(item => ({
          label: item.Turno,
          value: item.DF,
        })),
      },
      {
        title: formatMessage({
          id: 'productionOperationalScenario.df.transport',
        }),
        data: transportData.map(item => ({
          label: item.Turno,
          value: item.DF,
        })),
      },
      {
        title: formatMessage({ id: 'productionOperationalScenario.uf.load' }),
        data: loadData.map(item => ({
          label: item.Turno,
          value: item.UF,
        })),
      },
      {
        title: formatMessage({
          id: 'productionOperationalScenario.uf.transport',
        }),
        data: transportData.map(item => ({
          label: item.Turno,
          value: item.UF,
        })),
      },
    ]
  }, [data])

  return (
    <section
      className={
        (grid2 ? styles.containerGrid2 : styles.container) + ' ' + itemClass
      }
    >
      {dataChart.map((group, index) => (
        <div
          className={[styles.chartContainer, styles[`chart${index + 1}`]].join(
            ' '
          )}
        >
          <h4 className={styles.title}>{group.title}</h4>
          {data.length ? (
            <Column
              style={{ width: '100%' }}
              className={styles.chart}
              data={group.data}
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
              xField="label"
              yField="value"
              seriesField="label"
              legend={false}
              color={['#00a854', '#1890ff', '#a80051', '#fadb14']}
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
        </div>
      ))}
    </section>
  )
}

export default IndicatorsByCargoAndTransportation

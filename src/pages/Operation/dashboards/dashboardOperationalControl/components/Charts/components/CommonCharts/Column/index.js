import { getLocale, formatMessage } from 'umi'
import { Column } from '@ant-design/plots'
import { ChartNoData } from '../../ChartNoData'
import styles from './index.less'

const CommonChartsColumn = ({
  data = [],
  itemClass,
  titleId,
  xField,
  yField,
  yFieldAlias,
  xFieldFormat,
  xFieldAlias,
  xAxisGridLine = false,
  yAxisGridLine = false,
  seriesField,
  showLabels = false,
  showLegend,
  width,
  color = '#00a854',
}) => {
  const gridLine = {
    grid: {
      line: {
        style: {
          stroke: '#FFFFFF55',
          lineWidth: 2,
          lineDash: [4, 5],
          strokeOpacity: 0.7,
          shadowColor: 'transparent',
          shadowBlur: 10,
          shadowOffsetX: 5,
          shadowOffsetY: 5,
          cursor: 'pointer',
        },
      },
    },
  }

  const noGridLine = {
    line: false,
    grid: {
      line: false,
    },
    title: {
      text: ' ',
    },
  }

  return (
    <section className={styles.container + ' ' + itemClass} style={{ width }}>
      <h1 className={styles.title}>{formatMessage({ id: titleId })}</h1>
      {data.length ? (
        <Column
          data={data}
          style={{ width: '100%', height: '300px' }}
          meta={{
            [xField]: {
              alias: xFieldAlias,
              formatter: xFieldFormat,
            },
            [yField]: {
              alias: yFieldAlias,
              formatter: v =>
                Intl.NumberFormat(getLocale(), {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }).format(v),
            },
          }}
          yAxis={yAxisGridLine ? gridLine : noGridLine}
          xAxis={xAxisGridLine ? gridLine : noGridLine}
          xField={xField}
          yField={yField}
          seriesField={seriesField}
          legend={
            showLegend
              ? {
                  position: 'top',
                  itemName: {
                    style: {
                      fill: '#fff',
                      fontSize: 12,
                    },
                  },
                }
              : false
          }
          color={color}
          label={
            showLabels
              ? {
                  position: 'middle',
                  style: {
                    fill: '#fff',
                    fontWeight: 600,
                    fontSize: 11,
                  },
                }
              : false
          }
        />
      ) : (
        <ChartNoData />
      )}
    </section>
  )
}

export default CommonChartsColumn

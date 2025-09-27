import { getLocale, formatMessage } from 'umi'
import { Line } from '@ant-design/plots'
import { ChartNoData } from '../../ChartNoData'
import styles from './index.less'

function CommonChartsLine({
  data = [],
  width,
  autoRotate = false,
  title,
  titleId,
  yField,
  yFieldAlias = '',
  xField,
  xFieldAlias = '',
  xFieldFormat = v => ` ${v}h `,
  seriesField,
}) {
  return (
    <div className={styles.container} style={{ width }}>
      {title ? (
        title
      ) : titleId ? (
        <h1 className={styles.title}>{formatMessage({ id: titleId })}</h1>
      ) : (
        <></>
      )}
      {data.length ? (
        <Line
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
          data={data}
          xField={xField}
          yField={yField}
          seriesField={seriesField}
          legend={{
            position: 'top',
            itemName: {
              style: {
                fill: '#fff',
                fontSize: 12,
              },
            },
          }}
          xAxis={{
            label: {
              autoHide: true,
              autoRotate,
            },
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
          }}
          yAxis={{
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
          }}
          point={{
            size: 2.5,
            shape: 'circle',
            style: {
              r: 3,
            },
          }}
        />
      ) : (
        <ChartNoData />
      )}
    </div>
  )
}

export default CommonChartsLine

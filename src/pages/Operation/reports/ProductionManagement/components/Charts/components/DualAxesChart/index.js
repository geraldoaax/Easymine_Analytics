import React, { useEffect, useState } from 'react'
import { DualAxes } from '@ant-design/plots'
import { formatNum } from '../../'

function DualAxesChart({
  title = '',
  data = [],
  containerClassName,
  yField = ['value1', 'value2'],
  firstColorFor,
}) {
  const [dataChart, setDataChart] = useState([])
  const [max, setMax] = useState(100000)

  useEffect(() => {
    if (Array.isArray(data)) {
      setDataChart(data)
      const maxValue =
        Math.max(
          ...data.map(item => Math.max(item[yField[0]], item[yField[1]]))
        ) * 1.2
      setMax(maxValue)
    }
  }, [data])

  return (
    <div className={containerClassName}>
      <h1>{title}</h1>
      <DualAxes
        data={[dataChart, dataChart]}
        xField="label"
        yField={yField}
        meta={{
          [yField[0]]: {
            formatter: value => formatNum(value),
          },
          [yField[1]]: {
            formatter: value => formatNum(value),
          },
        }}
        yAxis={[
          {
            min: 0,
            max,
            label: {
              style: {
                fill: 'rgb(144, 144, 144)',
                fontWeight: 500,
                fontSize: 12,
              },
            },
            grid: {
              line: {
                style: {
                  stroke: '#ffffff1a',
                  strokeOpacity: 0.7,
                  shadowColor: 'black',
                  shadowBlur: 10,
                  shadowOffsetX: 5,
                  shadowOffsetY: 5,
                },
              },
            },
          },
          {
            min: 0,
            max,
            label: false,
          },
        ]}
        legend={{
          position: 'bottom',
          itemName: {
            style: {
              fill: '#fff',
              fontSize: 14,
              fontWeight: 500,
            },
          },
        }}
        geometryOptions={[
          {
            geometry: 'column',
            seriesField: 'type',
            color: data =>
              data.type === firstColorFor ? '#210456' : '#d52043',
            label: {
              position: 'middle',
              rotate: -1.56,
              style: {
                fill: '#fff',
              },
            },
          },
          {
            geometry: 'line',
            color: 'rgb(144, 144, 144)',
            lineStyle: {
              lineWidth: 2,
              lineHeight: '100%',
            },
          },
        ]}
        animation={false}
        slider={{
          textStyle: { fill: '#fff', opacity: 100 },
        }}
      />
    </div>
  )
}

export default DualAxesChart

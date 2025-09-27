import React, { useEffect, useState } from 'react'
import { Column } from '@ant-design/plots'
import { formatNum } from '../../index'

function ColumnChart({ title = '', data = [], containerClassName }) {
  const [dataChart, setDataChart] = useState([])

  useEffect(() => {
    if (Array.isArray(data)) {
      setDataChart(data)
    }
  }, [data])

  return (
    <div className={containerClassName}>
      <h1>{title}</h1>
      <Column
        data={dataChart}
        xField="label"
        yField="value"
        isGroup={true}
        seriesField="type"
        color={['#210456', '#71b438', '#707070', '#f39f00']}
        animation={false}
        meta={{
          value: { formatter: value => formatNum(value) },
        }}
        legend={{
          position: 'bottom',
          layout: 'vertical',
          flipPage: false,
          itemName: {
            style: {
              fill: '#fff',
              fontSize: 14,
              fontWeight: 500,
            },
          },
        }}
        label={{
          position: 'middle',
          labelLine: '2',
          rotate: -1.56,
          style: {
            fill: '#fff',
            fontWeight: 600,
            fontSize: 14,
          },
        }}
        yAxis={{
          position: 'right',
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
                stroke: '#ffffff36',
                strokeOpacity: 0.7,
                shadowColor: 'black',
                shadowBlur: 10,
                shadowOffsetX: 5,
                shadowOffsetY: 5,
              },
            },
          },
        }}
        xAxis={{
          label: {
            autoHide: false,
            autoRotate: true,
            style: {
              fill: '#fff',
              fontWeight: 500,
              fontSize: 12,
              marginBottom: 50,
            },
          },
        }}
      />
    </div>
  )
}

export default ColumnChart

import React from 'react'
import { Gauge } from '@ant-design/plots'

function AntGaugeChart({
  label,
  height = 150,
  posFix,
  value = 0,
  valueMax = 0,
  valuePercent = 0,
}) {
  const config = {
    percent: valuePercent ? valuePercent / 100 : value / valueMax,
    range: {
      color: 'l(0) 0:#3D76DD 1:#44d1dd',
    },
    startAngle: Math.PI,
    endAngle: 2 * Math.PI,
    indicator: null,
    statistic: {
      title: {
        offsetY: -8,
        style: {
          fontSize: '14px',
          color: '#44d1dd',
        },
        formatter: () => `${value}${posFix ? ` ${posFix}` : ''}`,
      },
      content: {
        offsetY: 16,
        style: {
          fontSize: '14px',
          color: '#fff',
        },
        formatter: () => label,
      },
    },
  }
  return <Gauge {...config} width={180} height={height} />
}

export default AntGaugeChart

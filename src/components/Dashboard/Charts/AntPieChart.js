import React, { useEffect, useState } from 'react'
import { Pie } from '@ant-design/plots'

function AntPieChart({ data = [], angleField = 'value', colorField = 'type' }) {
  const config = {
    appendPadding: 10,
    data,
    angleField: angleField,
    colorField: colorField,
    radius: 1,
    innerRadius: 0.6,
    legend: {
      position: 'left',
      flipPage: false,
      itemName: {
        style: {
          fill: '#fff',
          fontWeight: 500,
        },
      },
    },
    label: {
      type: 'inner',
      offset: '-50%',
      content: '{value}',
      style: {
        textAlign: '',
        fontSize: 14,
      },
    },
    interactions: [
      {
        type: 'element-selected',
      },
      {
        type: 'element-active',
      },
    ],
    statistic: {
      title: false,
      content: {
        style: {
          whiteSpace: 'pre-wrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        },
        content: '',
      },
    },
  }
  return <Pie {...config} />
}

export default AntPieChart

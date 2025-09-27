import React, { useEffect, useState } from 'react'
import { Bar } from '@ant-design/plots'

function AntBarChart({
  barWidth = 20,
  data = [],
  isGroup = false,
  labelPosition = 'middle',
  legendPosition = 'right-top',
  xField = 'value',
  yField = 'label',
  seriesField,
  hideLegend,
  meta,
}) {
  const config = {
    meta,
    //Configure the data source. The data source is a collection of objects.
    data,
    //The name of the data field corresponding to the graph in the x direction,
    //usually the field corresponding to the horizontal coordinate axis.
    xField: xField,
    //The name of the data field corresponding to the graph in the y direction,
    //usually the field corresponding to the vertical coordinate axis.
    yField: yField,
    xAxis: {
      label: {
        style: {
          fill: '#fff',
          fontWeight: 500,
          fontSize: 12,
        },
      },
    },
    yAxis: {
      label: {
        style: {
          fill: '#fff',
          fontWeight: 500,
          fontSize: 12,
        },
      },
    },
    isGroup: isGroup,
    legend: hideLegend
      ? false
      : {
          //top, top-right, top-left, bottom, bottom-right, bottom-left, left-bottom, left-top, right-bottom, right-top
          position: legendPosition,
          itemName: {
            style: {
              fill: '#fff',
              fontSize: 14,
              fontWeight: 500,
            },
          },
        },
    seriesField: seriesField,
    label: {
      position: labelPosition, // 'left', 'middle', 'right'
      style: { fill: '#fff' },
    },
    //Specify the width of bar, pixel value. Auto adapt by default.
    minBarWidth: barWidth,
    maxBarWidth: barWidth,
  }
  return <Bar {...config} />
}

export default AntBarChart

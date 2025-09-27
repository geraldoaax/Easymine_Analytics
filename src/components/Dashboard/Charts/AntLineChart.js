import React, { useEffect } from 'react'
import { Line } from '@ant-design/plots'
import moment from 'moment'

const decimalToTime = value => {
  const minutes = moment.duration(value, 'minutes')
  return moment.utc(minutes.asMilliseconds()).format('HH:mm:ss')
}

const AntLineChart = ({
  data = [],
  xField = 'label',
  yField = 'value',
  seriesField = 'type',
}) => {
  const config = {
    data,
    xField: xField,
    yField: yField,
    seriesField: seriesField,
    yAxis: {
      label: {
        formatter: (v, item, index) => decimalToTime(v),
      },
    },
    label: {
      formatter: (v, item) => {
        return v.time
      },
    },
    tooltip: {
      formatter: data => {
        return {
          name: data.type,
          value: decimalToTime(data.value),
        }
      },
    },
    color: ['#30e7a3', '#ffca74', '#fcf5bd', '#fa86ae', '#44d1dd'],
    point: {
      size: 5,
      shape: 'diamond',
    },
  }
  return (
    <>
      {Array.isArray(data) && data && !!data && data.length > 0 && (
        <Line {...config} />
      )}
    </>
  )
}
export default AntLineChart

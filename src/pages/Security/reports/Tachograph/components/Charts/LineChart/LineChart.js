/* eslint-disable no-redeclare */
/* eslint-disable react/react-in-jsx-scope */
import { useContext, memo, useState, useEffect } from 'react'
import { Row, Col, Empty } from 'antd'
import ReactEcharts from 'echarts-for-react' // or var ReactECharts = require('echarts-for-react');
import { formatMessage } from 'umi'
import { Collapsable } from '@/components/Collapsable'
import styles from './index.less'

import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts'

import _ from 'lodash'

// #region import do Context-Provider
import { ReportContext } from '@/pages/Security/reports/Tachograph/Context/ReportContext'
// #endregion

// var chartDom = document.getElementById('main');
// var myChart = echarts.init(chartDom);
// var option;

function LineChart() {
  const [data, setData] = useState([])
  const [dataCount, setDataCount] = useState([])

  // #region  ContextApi
  const appcontext = useContext(ReportContext)
  // #endregion
  useEffect(() => {
    setData([])
    if (!_.isEmpty(appcontext.filteredData)) {
      // calculations(appcontext.data)
      setData(appcontext.filteredData)
    }
  }, [appcontext.filteredData])

  const customTick = props => {
    const { payload, x, y, textAnchor, stroke, radius } = props
    return (
      <g className="recharts-layer recharts-polar-angle-axis-tick">
        <text
          radius={radius}
          stroke={stroke}
          x={x}
          y={y}
          style={{ fill: 'white', padding: '5px', margin: '5px' }}
          className="recharts-text recharts-polar-angle-axis-tick-value"
          textAnchor={textAnchor}
        >
          <tspan x={x} dy="0em">
            {payload.value}
          </tspan>
        </text>
      </g>
    )
  }

  const option3 = {
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true,
    },
    tooltip: {
      trigger: 'axis',
    },
    legend: {
      data: [
        formatMessage({ id: 'field.virtualTachograph.speedMin' }),
        formatMessage({ id: 'field.virtualTachograph.speed' }),
        formatMessage({ id: 'field.virtualTachograph.speedMax' })
      ],
      top: 25,
      textStyle: {
        color: '#eedbcd',
        fontSize: 16,
      },
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: data.map(({ Hora }) => `${Hora.split(' ')[0]} \n ${Hora.split(' ')[1]}`),
    },
    yAxis: {
      type: 'value',
    },
    series: [
      {
        name: formatMessage({ id: 'field.virtualTachograph.speedMin' }),
        type: 'line',
        data: data.map(({ VelocidadeMin }) => parseFloat(VelocidadeMin)),
        itemStyle: {
          color: '#4134f0',
        },
      },
      {
        name: formatMessage({ id: 'field.virtualTachograph.speed' }),
        type: 'line',
        data: data.map(({ Velocidade }) => parseFloat(Velocidade)),
        itemStyle: {
          color: '#00a854',
        },
      },
      {
        name: formatMessage({ id: 'field.virtualTachograph.speedMax' }),
        type: 'line',
        data: data.map(({ VelocidadeMax }) => parseFloat(VelocidadeMax)),
        itemStyle: {
          color: '#f04134',
        },
      },
    ],
  }

  if (data.length === 0) return <></>
  return (
    <div className={styles.Collapse}>
      <Collapsable titleId={'collapse.chart'} open>
        <Col span={25} verticalAlign={'center'} className="tachograph-line-chart" >
          <ResponsiveContainer width="100%" aspect={4.0 / 3.0}>
            <ReactEcharts
              option={option3}
              style={{ height: '350px', width: '100%', left: '0px' }}
              className={'react_for_echarts'}
            />
          </ResponsiveContainer>
        </Col>
      </Collapsable>
    </div>
  )
}
export default memo(LineChart)

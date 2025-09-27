/* eslint-disable no-redeclare */
/* eslint-disable react/react-in-jsx-scope */
import { useContext, memo, useState, useEffect } from 'react'
import { Row, Col, Empty } from 'antd'
import ReactEcharts from 'echarts-for-react' // or var ReactECharts = require('echarts-for-react');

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
import { ReportContext } from '@/pages/Operation/reports/Tachograph/components/contexts/ReportContext'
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
    if (!_.isEmpty(appcontext.data)) {
      // calculations(appcontext.data)
      setData(appcontext.data)
    }
  }, [appcontext.data])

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
    title: {
      text: 'Tacógrafo Virtual',
      left: 'center',
      // top: -20,
      textVerticalAlign: 'top',
      textStyle: {
        color: '#756e4f',
      },
    },

    tooltip: {
      trigger: 'axis',
    },
    legend: {
      data: ['Velocidade mínima', 'Velocidade', 'Velocidade máxima'],
      top: 25,
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: data.map(({ HoraFormatada }) => HoraFormatada),
    },
    yAxis: {
      type: 'value',
    },
    series: [
      {
        name: 'Velocidade mínima',
        type: 'line',
        data: data.map(({ VelocidadeMin }) => parseFloat(VelocidadeMin)),
        itemStyle: {
          color: '#4134f0',
        },
      },
      {
        name: 'Velocidade',
        type: 'line',
        data: data.map(({ Velocidade }) => parseFloat(Velocidade)),
        itemStyle: {
          color: '#00a854',
        },
      },
      {
        name: 'Velocidade máxima',
        type: 'line',
        data: data.map(({ VelocidadeMax }) => parseFloat(VelocidadeMax)),
        itemStyle: {
          color: '#f04134',
        },
      },
    ],
  }

  if (data.length === 0) return <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
  return (
    <Col span={25} verticalAlign={'center'} className="tachograph-line-chart">
      <ResponsiveContainer width="100%" aspect={4.0 / 3.0}>
        <ReactEcharts
          option={option3}
          style={{ height: '350px', width: '100%', left: '0px' }}
          className={'react_for_echarts'}
        />
      </ResponsiveContainer>
    </Col>
  )
}
export default memo(LineChart)

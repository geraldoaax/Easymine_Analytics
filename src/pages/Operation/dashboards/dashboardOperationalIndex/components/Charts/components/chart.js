import React from 'react'
import { getLocale } from 'umi'
import { Column } from '@ant-design/plots'

/**
 * Formata números exibindo decimais apenas quando diferentes de .00
 * @param {number} value - Valor a ser formatado
 * @returns {string} Valor formatado
 */
function formatNumber(value) {
  const num = Number(value)
  
  // Verifica se o número tem casas decimais significativas
  const hasDecimals = num % 1 !== 0
  
  return Intl.NumberFormat(getLocale(), {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(num)
}

function AntColumnChart({ data = [], xField = 'label', yField = 'value' }) {
  return (
    <Column
      data={data}
      meta={{
        [yField]: {
          formatter: formatNumber,
        },
      }}
      yAxis={{
        label: {
          style: {
            fill: '#fff',
            fontWeight: 500,
            fontSize: 12,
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
          },
        },
      }}
      xField={xField}
      yField={yField}
      legend={{
        position: 'right-top',
        itemName: {
          style: {
            fill: '#fff',
            fontSize: 14,
            fontWeight: 500,
          },
        },
      }}
      minColumnWidth={30}
      maxColumnWidth={30}
      label={{
        position: 'middle',
        style: {
          fill: '#fff',
          fontWeight: 600,
          fontSize: 11,
        },
      }}
      slider={{
        textStyle: { fill: '#fff', opacity: 100 },
      }}
    />
  )
}

export default AntColumnChart

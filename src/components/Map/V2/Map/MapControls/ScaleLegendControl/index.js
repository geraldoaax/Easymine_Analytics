import React, { useMemo } from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'
import { Typography } from 'antd'

const { Text } = Typography

const SquareColor = ({ color }) => {
  return (
    <div className={styles.squareColor} style={{ backgroundColor: color }} />
  )
}

const ScaleLegendItem = ({ label, color }) => {
  return (
    <div className={styles.legendItem}>
      <SquareColor color={color} />
      <Text strong>{label}</Text>
    </div>
  )
}

export const ScaleLegendControl = ({ scale, unit = '', visible = true }) => {
  if (!visible || !_.isArray(scale)) return null

  const options = useMemo(() => {
    return scale.reduce((acc, item, index) => {
      if (index % 2 === 0) {
        acc.push({
          value: item,
          color: scale[index + 1],
        })
      }
      return acc
    }, [])
  }, [scale])

  return (
    <div className={styles.legendControl}>
      <div className={styles.glass}>
        {options.map(item => (
          <ScaleLegendItem
            key={item.value}
            label={`${item.value} ${unit}`}
            color={item.color}
          />
        ))}
      </div>
    </div>
  )
}

import React from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'
import { ToolTwoTone, WarningTwoTone } from '@ant-design/icons'
import { Typography } from 'antd'

const { Text } = Typography

const legendOptions = [
  {
    label: formatMessage({ id: 'mapEquipment.legend.maintenance' }),
    key: '0',
    icon: <ToolTwoTone twoToneColor="#9b2a23" />,
  },
  {
    label: formatMessage({ id: 'mapEquipment.legend.idle' }),
    key: '1',
    icon: <WarningTwoTone twoToneColor="#fcaf16" />,
  },
]

const LegendItem = ({ label, icon }) => {
  return (
    <div className={styles.legendItem}>
      <div className={styles.icon}>{icon}</div>
      <Text strong>{label}</Text>
    </div>
  )
}

export const LegendControl = ({ visible = true }) => {
  if (!visible) return null

  return (
    <div className={styles.legendControl}>
      <div className={styles.glass}>
        {legendOptions.map(item => (
          <LegendItem key={item.key} label={item.label} icon={item.icon} />
        ))}
      </div>
    </div>
  )
}

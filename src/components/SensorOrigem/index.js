import React, { memo } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'

const { Option } = Select

const optionItems = [
  'configTelemetria.select.sensor.can',
  'configTelemetria.select.sensor.plm',
  'configTelemetria.select.sensor.manual',
  'configTelemetria.select.sensor.telemetria',
  'configTelemetria.select.sensor.vims',
]

function SensorOrigem({ onChange, value, disabled }) {
  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'general.option.description' })}
      size="default"
      optionFilterProp="children"
      onChange={onChange}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      value={value}
      disabled={disabled}
    >
      {optionItems.map(id => (
        <Option value={formatMessage({ id })} key={id}>
          {formatMessage({ id })}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SensorOrigem)

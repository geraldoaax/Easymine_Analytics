import React, { memo } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'

const { Option } = Select

function SelectMaintenanceType({ onChange, value, disabled }) {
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
      <Option value>
        {formatMessage({ id: 'maintenanceDetails.select.all' })}
      </Option>
      <Option value={false}>
        {formatMessage({
          id: 'maintenanceDetails.select.details',
        })}
      </Option>
    </Select>
  )
}

export default memo(SelectMaintenanceType)

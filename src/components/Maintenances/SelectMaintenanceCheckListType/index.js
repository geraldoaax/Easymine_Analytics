import React, { memo } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'

const { Option } = Select

function SelectMaintenanceCheckListType({ onChange, value, disabled }) {
  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({
        id: 'general.option.description',
      })}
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
      <Option value={1}>
        {formatMessage({ id: 'checklistItems.select.checklistEquipment' })}
      </Option>
      <Option value={2}>
        {formatMessage({
          id: 'checklistItems.select.checklistTrain',
        })}
      </Option>
    </Select>
  )
}

export default memo(SelectMaintenanceCheckListType)

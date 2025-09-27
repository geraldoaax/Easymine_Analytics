import React, { memo } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'

const { Option } = Select

function SelectShiftType({ onChange, value, disabled }) {
  return (
    <Select
      style={{ minWidth: 200 }}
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
      <Option value={'AG'}>
        {formatMessage({ id: 'componets.selectShiftType.day' })}
      </Option>
      <Option Select value={'AGT'}>
        {formatMessage({ id: 'componets.selectShiftType.shift' })}
      </Option>
      <Option Select value={'AGC'}>
        {formatMessage({ id: 'componets.selectShiftType.continuousShift' })}
      </Option>
      <Option Select value={'AGG'}>
        {formatMessage({ id: 'components.selectShiftType.grouped' })}
      </Option>
    </Select>
  )
}

export default memo(SelectShiftType)

import React, { memo } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'

const { Option } = Select

function SelectSystemYesOrNo({ onChange, value, disabled }) {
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
      <Option value={true}>
        {formatMessage({ id: 'componets.selectSystem.Yes' })}
      </Option>
      <Option Select value={false}>
        {formatMessage({ id: 'componets.selectSystem.No' })}
      </Option>
    </Select>
  )
}

export default memo(SelectSystemYesOrNo)

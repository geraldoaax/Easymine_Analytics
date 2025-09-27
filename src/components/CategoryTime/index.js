import React, { memo } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'

const { Option } = Select

function SelectCategoryTime({ onChange, value, disabled }) {
  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'component.placeholder.category' })}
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
      <Option value={6}>
        {formatMessage({ id: 'components.categoryTime.HMP' })}
      </Option>
      <Option value={7}>
        {formatMessage({ id: 'components.categoryTime.HMC' })}
      </Option>
    </Select>
  )
}

export default memo(SelectCategoryTime)

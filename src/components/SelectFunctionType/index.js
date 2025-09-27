import React, { memo } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'

const { Option } = Select

function SelectFunctionType({ onChange, value, disabled }) {
  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({
        id: 'feature.placeholder.optionFeature',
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
      <Option value={formatMessage({ id: 'feature.select.typeWebPage' })}>
        {formatMessage({ id: 'feature.select.typeWebPage' })}
      </Option>
      <Option value={formatMessage({ id: 'feature.select.typeClass' })}>
        {formatMessage({ id: 'feature.select.typeClass' })}
      </Option>
    </Select>
  )
}

export default memo(SelectFunctionType)

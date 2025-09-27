import React, { memo } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'

const { Option } = Select

function SelectYesOrNo({ onChange, value, disabled, ...rest }) {
  const dataTestId = rest['data-test-id'] || 'select-yes-or-no'

  return (
    <Select
      data-test-id={dataTestId}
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
      {...rest}
    >
      <Option value>{formatMessage({ id: 'occurrence.select.Yes' })}</Option>
      <Option value={false}>
        {formatMessage({
          id: 'occurrence.select.No',
        })}
      </Option>
    </Select>
  )
}

export default memo(SelectYesOrNo)

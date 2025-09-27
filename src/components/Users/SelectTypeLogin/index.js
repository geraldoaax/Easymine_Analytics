import React, { memo } from 'react'
import { Select } from 'antd'
import styles from './index.less'
// import { formatMessage } from 'umi';

const { Option } = Select

function SelectTypeLogin({ onChange, value, disabled }) {
  return (
    <Select
      className={styles.inputStyle}
      showSearch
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
      <Option key="AD" value="AD">
        AD
      </Option>
      <Option key="AZ" value="AZ">
        AZ
      </Option>
      <Option key="SI" value="SI">
        SI
      </Option>
    </Select>
  )
}

export default memo(SelectTypeLogin)

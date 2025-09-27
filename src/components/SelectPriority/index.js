import React, { memo } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'

const { Option } = Select

const options = [
  { id: 1, description: 'Normal' },
  { id: 2, description: 'Urgente' },
]

function SelectPriority({ onChange, value, disabled, allowClear }) {
  return (
    <Select
      className={styles.inputStyle}
      style={{ minWidth: 200 }}
      showSearch
      placeholder="Selecione uma prioridade"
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
      allowClear={allowClear}
    >
      {options.map(({ id, description }) => (
        <Option value={id} key={id}>
          {description}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectPriority)

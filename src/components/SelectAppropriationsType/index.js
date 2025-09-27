import React, { memo } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'

const { Option } = Select

function SelectAppropriationsType({ onChange, value, disabled }) {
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
      <Option value={'PRD'}>
        {formatMessage({ id: 'componets.selectAppropriationsType.agrupado' })}
      </Option>
      <Option Select value={'DET'}>
        {formatMessage({ id: 'componets.selectAppropriationsType.detalhado' })}
      </Option>
      <Option Select value={'DETCT'}>
        {formatMessage({ id: 'componets.selectAppropriationsType.detalhado/turno' })}
      </Option>
    </Select>
  )
}

export default memo(SelectAppropriationsType)

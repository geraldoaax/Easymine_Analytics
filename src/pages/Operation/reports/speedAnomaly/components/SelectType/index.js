/* eslint-disable react/react-in-jsx-scope */
import { memo } from 'react'
import { Select } from 'antd'
import styles from './index.less'

const { Option } = Select

function SelectType({ onChange, value, disabled }) {
  return (
    <Select
      style={{ width: 130 }}
      className={styles.inputStyle}
      showSearch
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
      defaultValue={'AG'}
    >
      <Option value="AG">Dia</Option>
      <Option value="AGT">Turno</Option>
      <Option value="AGC">Continuo/Turno</Option>
    </Select>
  )
}

export default memo(SelectType)

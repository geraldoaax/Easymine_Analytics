/* eslint-disable react/react-in-jsx-scope */
import { memo } from 'react'
import { Select } from 'antd'
import styles from './index.less'

const { Option } = Select

function SelectHourStart({ onChange, value, disabled, initialValues }) {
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
      defaultValue={initialValues}
    >
      <Option value="00:00:00">00:00:00</Option>
      <Option value="01:00:00">01:00:00</Option>
      <Option value="02:00:00">02:00:00</Option>
      <Option value="03:00:00">03:00:00</Option>
      <Option value="04:00:00">04:00:00</Option>
      <Option value="05:00:00">05:00:00</Option>
      <Option value="06:00:00">06:00:00</Option>
      <Option value="07:00:00">07:00:00</Option>
      <Option value="08:00:00">08:00:00</Option>
      <Option value="09:00:00">09:00:00</Option>
      <Option value="10:00:00">10:00:00</Option>
      <Option value="11:00:00">11:00:00</Option>
      <Option value="12:00:00">12:00:00</Option>
      <Option value="13:00:00">13:00:00</Option>
      <Option value="14:00:00">14:00:00</Option>
      <Option value="15:00:00">15:00:00</Option>
      <Option value="16:00:00">16:00:00</Option>
      <Option value="17:00:00">17:00:00</Option>
      <Option value="18:00:00">18:00:00</Option>
      <Option value="19:00:00">19:00:00</Option>
      <Option value="20:00:00">20:00:00</Option>
      <Option value="21:00:00">21:00:00</Option>
      <Option value="22:00:00">22:00:00</Option>
      <Option value="23:59:59">23:00:00</Option>
    </Select>
  )
}

export default memo(SelectHourStart)

/* eslint-disable react/react-in-jsx-scope */
import { memo } from 'react'
import { Select } from 'antd'
import styles from './index.less'

const { Option } = Select

function SelectHourEnd({ onChange, value, disabled, initialValues }) {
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
      <Option value="00:59:59">00:59:59</Option>
      <Option value="01:59:59">01:59:59</Option>
      <Option value="02:59:59">02:59:59</Option>
      <Option value="03:59:59">03:59:59</Option>
      <Option value="04:59:59">04:59:59</Option>
      <Option value="05:59:59">05:59:59</Option>
      <Option value="06:59:59">06:59:59</Option>
      <Option value="07:59:59">07:59:59</Option>
      <Option value="08:59:59">08:59:59</Option>
      <Option value="09:59:59">09:59:59</Option>
      <Option value="10:59:59">10:59:59</Option>
      <Option value="11:59:59">11:59:59</Option>
      <Option value="12:59:59">12:59:59</Option>
      <Option value="13:59:59">13:59:59</Option>
      <Option value="14:59:59">14:59:59</Option>
      <Option value="15:59:59">15:59:59</Option>
      <Option value="16:59:59">16:59:59</Option>
      <Option value="17:59:59">17:59:59</Option>
      <Option value="18:59:59">18:59:59</Option>
      <Option value="19:59:59">19:59:59</Option>
      <Option value="20:59:59">20:59:59</Option>
      <Option value="21:59:59">21:59:59</Option>
      <Option value="22:59:59">22:59:59</Option>
      <Option value="23:59:59">23:59:59</Option>
    </Select>
  )
}

export default memo(SelectHourEnd)

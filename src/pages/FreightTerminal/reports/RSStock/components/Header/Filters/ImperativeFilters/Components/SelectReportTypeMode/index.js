import React from 'react';
import { formatMessage } from 'umi';
import { Select } from 'antd';

const { Option } = Select;


/**
 * 
 * @param {object} props
 * @param {string} props.value
 * @param {(value:string)=>void} props.onChange
 * @returns 
 */
export const SelectReportTypeMode = ({ value, onChange }) => {

  return (
    <Select
      defaultValue="Area"
      value={value}
      style={{ width: 200 }}
      onChange={(val) => { console.log('SelectReportTypeMode', val); onChange(val) }}
    >
      <Option value="Area">{formatMessage({ id: 'field.area' })}</Option>
      {/* <Option value="Client">{formatMessage({ id: 'field.client' })}</Option> */}
      <Option value="Origin">{formatMessage({ id: 'field.origin' })}</Option>
    </Select>
  )

}
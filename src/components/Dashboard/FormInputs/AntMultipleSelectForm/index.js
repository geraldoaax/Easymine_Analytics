import React from 'react'
import AntFormItem from '../AntFormItem'
import { Select } from 'antd'
import { formatMessage } from 'umi'

function AntMultipleSelectForm({
  name,
  labelId,
  placeholderId,
  onChange,
  options = [],
  required,
}) {
  const handleChange = value => {
    if (onChange) onChange(value)
  }

  if(options?.length <= 0) return <></>
  return (
    <AntFormItem name={name} labelId={labelId} required={required}>
      <Select
        mode="multiple"
        style={{ width: '100%' }}
        placeholder={formatMessage({ id: placeholderId })}
        onChange={handleChange}
        optionLabelProp="label"
        allowClear
      >
        {options?.map((item, i) => (
          <Option
            key={`option-${name}-${i}`}
            value={item['id']}
            label={item['desc']}
          >
            {item['desc']}
          </Option>
        ))}
      </Select>
    </AntFormItem>
  )
}

export default AntMultipleSelectForm

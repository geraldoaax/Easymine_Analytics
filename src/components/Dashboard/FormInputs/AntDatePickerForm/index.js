import React from 'react'
import { DatePicker } from 'antd'
import { formatMessage } from 'umi'
import AntFormItem from '../AntFormItem'

function AntDatePickerForm({
  name,
  labelId,
  placeholderId,
  onChange,
  showTime,
  required,
  format,
  disabledDate,
  showNow = false,
  disabled,
}) {
  return (
    <AntFormItem name={name} labelId={labelId} required={required}>
      <DatePicker
        showNow={showNow}
        format={format}
        showTime={showTime}
        disabled={disabled}
        onOk={date => {
          onChange && onChange(date)
        }}
        onClick={date => {
          onChange && onChange(date)
        }}
        placeholder={formatMessage({ id: placeholderId })}
        disabledDate={disabledDate}
      />
    </AntFormItem>
  )
}

export default AntDatePickerForm

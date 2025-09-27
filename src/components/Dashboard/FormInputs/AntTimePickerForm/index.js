import React from 'react'
import { TimePicker, Form } from 'antd'
import { formatMessage } from 'umi'
import AntFormItem from '../AntFormItem'

function AntTimePickerForm({ name, labelId, placeholderId }) {
  const [form] = Form.useForm()
  return (
    <AntFormItem name={name} labelId={labelId}>
      <TimePicker
        showNow={false}
        // onOk={date => appcontext.setDateStart(date)}
        // onClick={date => appcontext.setDateStart(date)}
        placeholder={formatMessage({ id: placeholderId })}
      />
    </AntFormItem>
  )
}

export default AntTimePickerForm

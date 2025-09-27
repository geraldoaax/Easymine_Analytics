import React from 'react'
import { Form } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'

function AntFormItem({ children, name, labelId, required, errorMessageId }) {
  const [form] = Form.useForm()
  return (
    <Form.Item
      className={styles.formItem}
      name={name}
      label={formatMessage({ id: labelId })}
      rules={[
        {
          required: required || false,
          message: formatMessage({ id: 'dashboard.filter.requiredMessage' }),
        },
      ]}
    >
      {children}
    </Form.Item>
  )
}

export default AntFormItem

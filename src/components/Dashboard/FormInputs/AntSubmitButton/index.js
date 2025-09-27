import React from 'react'
import { Button, Form } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import { formatMessage } from 'umi'
import formItemStyles from '../AntFormItem/index.less'

function AntSubmitButton({ text, textLoading, loading, onClick, disabled }) {
  const [form] = Form.useForm()
  return (
    <Form.Item className={formItemStyles.formItem}>
      <Button
        onClick={onClick}
        loading={loading}
        htmlType="submit"
        icon={<SearchOutlined />}
        disabled={disabled}
      >
        {loading && !!textLoading
          ? formatMessage({ id: textLoading })
          : formatMessage({ id: text })}
      </Button>
    </Form.Item>
  )
}

export default AntSubmitButton

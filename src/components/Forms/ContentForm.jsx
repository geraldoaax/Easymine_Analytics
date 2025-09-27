import React, { useState, useEffect } from 'react'
import { formatMessage } from 'umi'
import { Form, Button, InputNumber, Input } from 'antd'
import styles from './index.less'

import SelectYesOrNo from '@/components/SelectYesOrNo'

const tailLayout = {
  wrapperCol: { offset: 8, span: 16 },
}

export default function ContentForm(props) {
  const { handleSave, geomCode, close, record } = props

  const [form] = Form.useForm()

  const onReset = () => {
    form.setFieldsValue({
      description: '',
    })
  }

  const onFinish = () => {
    handleSave(form)
  }

  useEffect(() => {
    //form.resetFields();
    form.setFieldsValue({
      code: geomCode,
    })
    //console.log('geomCode', geomCode);
  }, [geomCode])

  return (
    <Form layout="vertical" form={form} name="SourceForm" onFinish={onFinish}>
      <Form.Item
        name="code"
        label={formatMessage({ id: 'destiny.label.code' })}
        rules={[
          {
            required: true,
            message: formatMessage({ id: 'destiny.code.validation' }),
          },
        ]}
      >
        <InputNumber disabled name="code" />
      </Form.Item>

      <Form.Item
        name="description"
        label={formatMessage({ id: 'destiny.label.description' })}
        rules={[
          {
            required: true,
            message: formatMessage({ id: 'destiny.description.validation' }),
          },
        ]}
      >
        <Input name="Descricao" />
      </Form.Item>

      <Form.Item
        name="active"
        label={formatMessage({ id: 'destiny.label.active' })}
        rules={[
          {
            required: true,
            message: formatMessage({ id: 'destiny.active.validation' }),
          },
        ]}
      >
        <SelectYesOrNo />
      </Form.Item>

      <Button className={styles.button} type="primary" htmlType="submit">
        OK
      </Button>
      <Button
        className={styles.button}
        htmlType="button"
        onClick={() => {
          close(false)
          onReset()
        }}
      >
        {formatMessage({ id: 'button.Cancel' })}
      </Button>
    </Form>
  )
}

import React, { useEffect } from 'react'
import { formatMessage } from 'umi'
import { Modal, Form, InputNumber } from 'antd'
import { isNaNumber } from '@/utils/mathUtils'
import { openNotificationWithIcon } from '@/utils/notifications'


/**
 * 
 * @param {Object} props
 * @param {boolean} props.visible
 * @param {({ value: number}) => void} props.onSubmit
 * @param {() => void} props.onCancel
 * @returns 
 */
export const ModalAdd = ({ visible, onSubmit, onCancel }) => {

  const [form] = Form.useForm()

  const handleOk = () => {
    form.validateFields().then(values => {

      if (isNaNumber(values.value)) {
        openNotificationWithIcon('error', formatMessage({ id: 'weight.manager.modal.add.error.nan' }))
        return
      }


      onSubmit && onSubmit(values)
    })
  }

  const handleCancel = () => {
    onCancel && onCancel()
  }

  useEffect(() => {
    if (visible) {
      form.resetFields()
    }
  }, [visible])


  return (
    <Modal
      title={formatMessage({ id: 'weight.manager.modal.add.title' })}
      open={visible}
      onOk={handleOk}
      onCancel={handleCancel}
    >
      <Form form={form} layout="vertical" name="ModalAddForm">
        <Form.Item
          label={formatMessage({ id: 'weight.manager.modal.add.value' })}
          name="value"
        >
          <InputNumber style={{ width: '100%' }} />
        </Form.Item>
      </Form>
    </Modal>)
}


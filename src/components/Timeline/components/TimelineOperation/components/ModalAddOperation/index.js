/* eslint-disable no-nested-ternary */
// #region import do react, antd, dva e umi
import React, { memo, useState, useContext } from 'react'
import { Input, DatePicker, notification, Modal, Form } from 'antd'
import { formatMessage } from 'umi'
import _ from 'lodash'
// #endregion

// #region import do ContextApi
import { OperationContext } from '@/components/Timeline/components/TimelineOperation/contexts/OperationContext'
// #endregion

// #region import dos components
import SelectEquipamentTag from '@/components/Equipments/SelectEquipamentTag'
import SelectOperationActivity from '@/components/Operations/SelectOperationActivity'
// #endregion

// #region styles
import styles from './index.less'
// #endregion

// #region component
function ModalAddOperationForm() {
  const [form] = Form.useForm()
  // #region ContextApi
  const appcontext = useContext(OperationContext)
  // #endregion

  // #region const
  const { TextArea } = Input
  const [loading, setLoading] = useState(false)

  const { validateFields } = form

  // #region const
  const openNotificationWithIcon = (
    type,
    returnMenssage,
    returnDescription
  ) => {
    notification[type]({
      message: returnMenssage,
      description: returnDescription,
    })
  }
  // #endregion

  // #region functions
  async function handleOk() {
    setLoading(true)

    await validateFields()
      .then(values => {
        const DataHoraInicio = _.get(values, 'DateDetailing')

        appcontext.createNewTimelineOperation({
          ...values,
          DataHoraInicio,
        })
        openNotificationWithIcon(
          'success',
          formatMessage({ id: 'operation.add.success' })
        )
      })
      .catch(errorInfo => {
        openNotificationWithIcon(
          'error',
          formatMessage({ id: 'operation.add.error', errorInfo })
        )
      })

    appcontext.updateVisibleModalAddOperation(null)
    setLoading(false)
  }

  function handleCancel() {
    form.resetFields()
    appcontext.updateVisibleModalAddOperation(null)
  }
  // #endregion

  return (
    <Modal
      // title={formatMessage({ id: 'operation.modal.addOperation' })}
      title="Adicionar Operação"
      open={appcontext.visibleModalAddOperation}
      onOk={handleOk}
      confirmLoading={loading}
      onCancel={handleCancel}
    >
      <Form layout="vertical" form={form} name="ModalUpdateOccurrenceForm">
        <Form.Item
          label={formatMessage({ id: 'operation.label.equipment' })}
          rules={[
            {
              required: true,
              message: formatMessage({ id: 'equipment.tag.placeholder' }),
            },
          ]}
        >
          <SelectEquipamentTag disabled />
        </Form.Item>

        <Form.Item
          label={formatMessage({ id: 'operation.label.task' })}
          rules={[
            {
              required: true,
              message: formatMessage({ id: 'equipment.tag.placeholder' }),
            },
          ]}
        >
          <SelectOperationActivity />
        </Form.Item>

        <Form.Item
          label={formatMessage({ id: 'operation.label.startDateAndTime' })}
          rules={[
            {
              required: true,
              message: formatMessage({ id: 'equipment.tag.placeholder' }),
            },
          ]}
        >
          <DatePicker
            className={styles.datePicker}
            showTime
            placeholder={formatMessage({ id: 'date.title' })}
          />
        </Form.Item>

        <Form.Item
          label={formatMessage({ id: 'operation.label.startHourmeter' })}
          rules={[
            {
              required: true,
              message: formatMessage({ id: 'equipment.tag.placeholder' }),
            },
          ]}
        >
          <Input name="starthourmeter" className={styles.inputStyle}></Input>
        </Form.Item>

        <Form.Item
          label={formatMessage({ id: 'operation.label.observation' })}
          rules={[
            {
              required: true,
              message: formatMessage({ id: 'equipment.tag.placeholder' }),
            },
          ]}
        >
          <TextArea
            name="observation"
            className={styles.inputStyle}
            rows={3}
          ></TextArea>
        </Form.Item>
      </Form>
    </Modal>
  )
}
// #endregion

// #region export component
export default memo(ModalAddOperationForm)
// #endregion

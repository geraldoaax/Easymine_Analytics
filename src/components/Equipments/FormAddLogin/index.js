// #region import do react, antd, dva e umi
import React, { useState, memo, useEffect } from 'react'
import { formatMessage } from 'umi'
import { notification, Form, Input, Button, DatePicker } from 'antd'
import moment from 'moment'
const { TextArea } = Input
// #endregion

// #region import do ContextApi
// #endregion

// #region import dos components
import SelectUserOperator from '@/components/Users/SelectUserOperator'
import InputNumberHorimetro from '@/components/Equipments/InputNumberHorimetro'
import SelectEquipamentTag from '@/components/Equipments/SelectEquipamentTag'

// #endregion

// #region import da api
import { add } from './services/api'
// #endregion

function FormAddLogin({ equipmentID }) {
  // #region consts
  const [form] = Form.useForm()
  const { validateFields, getFieldsError, getFieldValue, setFieldsValue } = form

  const [confirmLoading, setConfirmLoading] = useState(false)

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

  // #region ContextApi
  // #endregion

  // #region functions
  async function handleOk() {
    setConfirmLoading(true)

    await validateFields()
      .then(values => {
        const DataLogin = moment.utc(_.get(values, 'DateLogin'), 'pt')
        const DataLogout = moment.utc(_.get(values, 'DateLogout'), 'pt')
        const HorimetroLogout = _.get(values, 'HorimeterLogout')
          ? _.get(values, 'HorimeterLogout')
          : 'null'

        add({ ...values, DataLogin, DataLogout, HorimetroLogout })
        openNotificationWithIcon(
          'success',
          formatMessage({ id: 'login.add.success' })
        )
      })
      .catch(errorInfo => {
        openNotificationWithIcon(
          'error',
          formatMessage({ id: 'login.add.error', errorInfo })
        )
      })

    form.resetFields()
    setConfirmLoading(false)
  }

  function handleCancel() {
    form.resetFields()
  }

  // #endregion

  // #region effects
  useEffect(() => {
    setFieldsValue({
      EquipamentoID: equipmentID,
    })
  }, [equipmentID])
  // #endregion

  return (
    <>
      <Form layout="vertical" form={form} name="FormActivityAdd">
        <Form.Item
          name="EquipamentoID"
          label={formatMessage({ id: 'occurrence.label.equipment' })}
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
          name="UsuarioID"
          label={formatMessage({ id: 'occurrence.label.operator' })}
          rules={[{ required: true }]}
        >
          <SelectUserOperator />
        </Form.Item>

        <Form.Item
          name="DateLogin"
          label={formatMessage({ id: 'placeholder.dateLogin' })}
          rules={[
            {
              required: true,
              message: formatMessage({ id: 'equipment.tag.placeholder' }),
            },
          ]}
        >
          <DatePicker
            showTime
            placeholder={formatMessage({ id: 'date.title' })}
          />
        </Form.Item>

        <Form.Item
          noStyle
          shouldUpdate={(prevValues, currentValues) =>
            prevValues.EquipamentoID !== currentValues.EquipamentoID
          }
        >
          {() => (
            <Form.Item
              name="HorimetroLogin"
              label={formatMessage({ id: 'placeholder.horimeterLogin' })}
              rules={[{ required: true }]}
            >
              <InputNumberHorimetro
                EquipamentoID={form.getFieldValue('EquipamentoID')}
              />
            </Form.Item>
          )}
        </Form.Item>

        <Form.Item
          name="DateLogout"
          label={formatMessage({ id: 'placeholder.dateLogout' })}
          rules={[
            {
              required: false,
            },
          ]}
        >
          <DatePicker
            showTime
            placeholder={formatMessage({ id: 'date.title' })}
          />
        </Form.Item>

        <Form.Item
          noStyle
          shouldUpdate={(prevValues, currentValues) =>
            prevValues.EquipamentoID !== currentValues.EquipamentoID
          }
        >
          {() => (
            <Form.Item
              name="HorimeterLogout"
              label={formatMessage({ id: 'placeholder.horimeterLogout' })}
              rules={[{ required: false }]}
            >
              <InputNumberHorimetro
                EquipamentoID={form.getFieldValue('EquipamentoID')}
              />
            </Form.Item>
          )}
        </Form.Item>

        <Button key="submit" onClick={handleOk} type="primary">
          {formatMessage({ id: 'component.titleButton.Save' })}
        </Button>
      </Form>
    </>
  )
}

// #region export component
export default memo(FormAddLogin)
// #endregion

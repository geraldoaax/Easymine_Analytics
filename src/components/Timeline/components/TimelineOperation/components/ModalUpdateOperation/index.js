/* eslint-disable no-nested-ternary */
// #region import do react, antd, dva e umi
import React, { memo, useState, useContext, useEffect } from 'react'
import { Input, DatePicker, notification, Form, Modal } from 'antd'
import { formatMessage } from 'umi'
import _ from 'lodash'
import moment from 'moment'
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
function ModalUpdateOperationForm() {
  const [form] = Form.useForm()
  const {
    validateFields,
    resetFields,
    getFieldDecorator,
    getFieldsError,
    setFieldsValue,
    getFieldValue,
  } = form
  // #region ContextApi
  const appcontext = useContext(OperationContext)
  // #endregion

  // #region  const
  const OperacaoID = _.get(appcontext.record, 'OperacaoID')
  const EquipamentoID = _.get(appcontext.record, 'EquipamentoID')

  const { TextArea } = Input

  const [loading, setLoading] = useState(false)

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
        UpdateOperation(values)
      })
      .catch(errorInfo => {
        openNotificationWithIcon(
          'error',
          formatMessage({ id: 'operation.update.error', errorInfo })
        )
      })

    appcontext.updateVisibleModalUpdateOperation(null)
    setLoading(false)
  }

  async function UpdateOperation(values) {
    const dataHora = moment.utc(_.get(values, 'DateUpdate'), 'pt')
    if ((await validationDate(values.DataInicio)) === true) return
    values.DataInicio = dataHora
    appcontext.updateOldOperation({
      OperacaoID,
      EquipamentoID,
      ...values,
    })
    await openNotificationWithIcon(
      'success',
      formatMessage({ id: 'operation.update.success' })
    )
  }

  async function validationDate(date) {
    const prevDataHoraInicio = _.get(
      appcontext.lastOperation.data,
      'DataInicio'
    )
    let returValidateOperation = false

    if (moment(prevDataHoraInicio).isBefore(moment(date)) === true) {
      openNotificationWithIcon(
        'error',
        'Não é permitido alterar, pois a data é maior ou igual a data da operação atual!'
      )
      returValidateOperation = true
    }

    return returValidateOperation
  }

  function handleCancel() {
    form.resetFields()
    appcontext.updateVisibleModalUpdateOperation(null)
  }
  // #endregion

  // #region use effects
  useEffect(() => {
    if (appcontext.visibleModalUpdateOperation) {
      setFieldsValue({
        DataInicio: moment.utc(_.get(appcontext.record, 'DataInicio')),
        HorimetroInicial: _.get(appcontext.record, 'HorimetroInicial'),
        HorimetroFinal: _.get(appcontext.record, 'HorimetroFinal'),
        FrenteID: _.get(appcontext.record, 'FrenteID'),
        Obs: _.get(appcontext.record, 'Obs'),
      })
    }
  }, [appcontext.visibleModalUpdateOperation])
  // #endregion

  return (
    <Modal
      // title={formatMessage({ id: 'occurrence.modal.updateOperation' })}
      title={`Atualizar Operação - ${OperacaoID}`}
      open={appcontext.visibleModalUpdateOperation}
      onOk={handleOk}
      confirmLoading={loading}
      onCancel={handleCancel}
    >
      <Form layout="vertical" form={form} name="ModalUpdateOperationForm">
        <Form.Item
          name="FrenteID"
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
          name="DataInicio"
          label={formatMessage({ id: 'operation.label.startDateAndTime' })}
          rules={[
            {
              required: true,
              message: formatMessage({ id: 'date.title' }),
            },
          ]}
        >
          <DatePicker
            className={styles.datePicker}
            disabled
            showTime
            placeholder={formatMessage({ id: 'date.title' })}
          />
        </Form.Item>

        <Form.Item
          name="DateUpdate"
          label="Atualizar a Data Atual "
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
          name="Obs"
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
// #endregion component

// #region export component
export default memo(ModalUpdateOperationForm)
// #endregion

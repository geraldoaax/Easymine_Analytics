/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable no-nested-ternary */
// #region import do react, antd, dva e umi
import { memo, useEffect, useState, useContext } from 'react'
import { DatePicker, notification, Form, Modal, Input } from 'antd'
import { formatMessage } from 'umi'
import _ from 'lodash'
import moment from 'moment'
// #endregion

// #region import do ContextApi
import { OccurrenceContext } from '@/components/Timeline/components/TimelineOccurrence/contexts/OccurrenceContext'
// #endregion

// #region import dos components
import InputNumberHorimetro from '@/components/Equipments/InputNumberHorimetro'
import SelectOperationActivityWithDates from '@/components/Operations/SelectOperationActivityWithDates'
import SelectEquipamentTag from '@/components/Equipments/SelectEquipamentTag'
import SelectLoginByEquipmentTop100 from '@/components/Equipments/SelectLoginByEquipmentTop100'
import SelectOperationOccurrence from '@/components/Operations/SelectOperationOccurrence'
// #endregion

// #region styles
import styles from './index.less'
// #endregion

// #region component
function ModalUpdateOccurrenceForm() {
  const [form] = Form.useForm()
  const { validateFields, setFieldsValue } = form
  // #region ContextApi
  const appcontext = useContext(OccurrenceContext)
  // #endregion

  // #region  const
  const [loading, setLoading] = useState(false)
  const [idEquip, setidEquip] = useState(null)
  const [ControleHoraID, setControleHoraID] = useState(null)
  const { TextArea } = Input

  const openNotificationWithIcon = (
    type,
    returnMenssage,
    returnDescription
  ) => {
    notification[type]({
      duration: 15,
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
        UpdateOccurrence(values)
      })
      .catch(errorInfo => {
        openNotificationWithIcon(
          'error',
          formatMessage({ id: 'occurrence.update.error', errorInfo })
        )
      })

    form.resetFields()
    await appcontext.updateVisibleModalUpdateOccurrence(null)
    setLoading(false)
  }
  async function UpdateOccurrence(values) {
    const dataHora = moment.utc(_.get(values, 'DateUpdate'), 'pt')
    if ((await validateOperation(values.OperacaoID)) === true) return
    if ((await validationToNotAllowHm(values.OcorrenciaID)) === true) return
    if ((await validationDate(dataHora)) === true) return

    await appcontext.updateOldOccurrence({
      ...values,
      ControleHoraID,
      dataHora,
    })
    await openNotificationWithIcon(
      'success',
      formatMessage({ id: 'occurrence.update.success' })
    )
  }

  async function validateOperation(operationID) {
    const prevOperationID = _.get(appcontext.record, 'OperacaoID')
    let returValidateOperation = false

    if (operationID !== prevOperationID) {
      openNotificationWithIcon(
        'error',
        'Não é permitido alterar a operação, faça o ajuste utilizando o Timeline de Operações!'
      )
      returValidateOperation = true
    }

    return returValidateOperation
  }

  async function validationDate(date) {
    const prevDataHoraInicio = _.get(
      appcontext.lastOcorrence.data,
      'DataHoraInicio'
    )
    let returValidateOperation = false

    if (moment(prevDataHoraInicio).isBefore(moment(date)) === true) {
      openNotificationWithIcon(
        'error',
        'Não é permitido alterar, pois a data é maior ou igual a data da ocorrência atual!'
      )
      returValidateOperation = true
    }

    return returValidateOperation
  }

  async function validationToNotAllowHm(ocorrenceID) {
    const prevOcorrenciaID = _.get(appcontext.record, 'OcorrenciaID')
    let returValidate = false

    if (ocorrenceID !== prevOcorrenciaID) {
      const result = await appcontext.GetOcorrenceById(ocorrenceID)
      const parentID = _.get(_.first(result), 'ParentID')
      const idCategoriasTempo = _.get(_.first(result), 'idCategoriasTempo')

      if (
        idCategoriasTempo === 6 ||
        parentID === 6 ||
        idCategoriasTempo === 7 ||
        parentID === 7
      ) {
        openNotificationWithIcon(
          'error',
          'Não é permitido alterar a ocorrência para uma ocorrência de manutenção, faça utilizando o acompanhamento de manutenção!'
        )
        returValidate = true
      }
    }

    return returValidate
  }

  function handleCancel() {
    form.resetFields()
    appcontext.updateVisibleModalUpdateOccurrence(null)
  }
  // #endregion

  // #region useeffects
  useEffect(() => {
    if (appcontext.visibleModalUpdateOccurrence === true) {
      setControleHoraID(_.get(appcontext.record, 'ControleHoraID'))
      setidEquip(_.get(appcontext.record, 'EquipamentoID'))
      setFieldsValue({
        ControleHoraID: _.get(appcontext.record, 'ControleHoraID'),
        DataHoraInicio: moment.utc(_.get(appcontext.record, 'DataHoraInicio')),
        EquipamentoID: _.get(appcontext.record, 'EquipamentoID'),
        OperacaoID: _.get(appcontext.record, 'OperacaoID'),
        OcorrenciaID: _.get(appcontext.record, 'OcorrenciaID'),
        LoginID: _.get(appcontext.record, 'LoginID'),
        Horimetro: _.get(appcontext.record, 'Horímetro'),
        Observacao: _.get(appcontext.record, 'Obs'),
      })
    }
  }, [appcontext.visibleModalUpdateOccurrence])
  // #endregion

  return (
    <Modal
      title={formatMessage({ id: 'occurrence.modal.editOccurrence' })}
      open={appcontext.visibleModalUpdateOccurrence}
      onOk={handleOk}
      confirmLoading={loading}
      onCancel={handleCancel}
    >
      <Form layout="vertical" form={form} name="ModalUpdateOccurrence">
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
          name="OcorrenciaID"
          label={formatMessage({ id: 'occurrence.label.currentlyOccurrence' })}
          rules={[
            {
              required: true,
              message: formatMessage({ id: 'equipment.tag.placeholder' }),
            },
          ]}
        >
          <SelectOperationOccurrence EquipamentoID={idEquip} />
        </Form.Item>
        <Form.Item
          name="DataHoraInicio"
          label="Data atual"
          rules={[
            {
              required: true,
              message: formatMessage({ id: 'equipment.tag.placeholder' }),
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
          name="OperacaoID"
          label="Operação"
          rules={[
            {
              required: true,
              message: formatMessage({ id: 'equipment.tag.placeholder' }),
            },
          ]}
        >
          <SelectOperationActivityWithDates EquipamentoID={idEquip} />
        </Form.Item>

        <Form.Item
          name="LoginID"
          label="Login"
          rules={[
            {
              required: true,
              message: formatMessage({ id: 'equipment.tag.placeholder' }),
            },
          ]}
        >
          <SelectLoginByEquipmentTop100 EquipamentoID={idEquip} />
        </Form.Item>

        <Form.Item
          noStyle
          shouldUpdate={(prevValues, currentValues) =>
            prevValues.EquipamentoID !== currentValues.EquipamentoID
          }
        >
          {() => (
            <Form.Item
              name="Horimetro"
              label={formatMessage({ id: 'equipment.Horimeter' })}
              rules={[{ required: true }]}
            >
              <InputNumberHorimetro
                EquipamentoID={form.getFieldValue('EquipamentoID')}
              />
            </Form.Item>
          )}
        </Form.Item>

        <Form.Item
          name="Observacao"
          label={formatMessage({ id: 'occurrence.label.observation' })}
          rules={[
            {
              required: false,
              message: formatMessage({ id: 'occurrence.label.observation' }),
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
export default memo(ModalUpdateOccurrenceForm)
// #endregion

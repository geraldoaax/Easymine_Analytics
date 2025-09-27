/* eslint-disable no-nested-ternary */
import React, { memo, useEffect, useState } from 'react'
import { Form } from '@ant-design/compatible'
import '@ant-design/compatible/assets/index.css'
import {
  Drawer,
  Input,
  Button,
  Typography,
  DatePicker,
  notification,
} from 'antd'
import { useDispatch, useSelector } from 'dva'
import { formatMessage } from 'umi'
import _ from 'lodash'
// import locale from 'antd/es/date-picker/locale/pt_BR';
import moment from 'moment'

import InputNumberHorimetro from '@/components/Equipments/InputNumberHorimetro'
import SelectEquipamentTag from '@/components/Equipments/SelectEquipamentTag'
import SelectOperationActivity from '@/components/Operations/SelectOperationActivity'
import SelectOperationOccurrence from '@/components/Operations/SelectOperationOccurrence'
import SelectUserOperator from '@/components/Users/SelectUserOperator'
import modelOccurrence from './models/modal-timeline-modal-occurreence-model'
import styles from './index.less'
import {
  updateTimelineOccurrence,
  createNewTimelineOcurrence,
} from './services/api'

const { Text } = Typography
const { TextArea } = Input
const FormItem = Form.Item

function ModalOccurrenceForm({ form }) {
  const dispatch = useDispatch()
  const [LoadingButton, setLoadingButton] = useState(false)

  const {
    validateFields,
    resetFields,
    getFieldDecorator,
    getFieldsError,
    setFieldsValue,
  } = form

  const visibleOccurrence = useSelector(
    state => state[modelOccurrence.namespace].visibleOccurrence
  )

  const idEquip = useSelector(
    state =>
      state[
        'modules/Operation/components/ModalMessageEquipment/components/ModalTimeline'
      ].idEquip
  )

  const occurrence = useSelector(state => state[modelOccurrence].occurrence)

  const ControleHoraID = _.get(occurrence, 'ControleHoraID')
  const dateStart = _.get(occurrence, 'DataHoraInicio')

  async function onClose() {
    resetFields()
    dispatch(closeOcurrence())
  }

  useEffect(() => {
    if (visibleOccurrence) {
      setFieldsValue({
        ControleHoraID: _.get(occurrence, 'ControleHoraID'),
        EquipamentoID: _.get(occurrence, 'EquipamentoID'),
        FrenteID: _.get(occurrence, 'FrenteID'),
        OcorrenciaID: _.get(occurrence, 'OcorrenciaID'),
        OperadorID: _.get(occurrence, 'OperadorID'),
        Horimetro: _.get(occurrence, 'Horímetro'),
        Observacao: _.get(occurrence, 'Obs'),
      })
    }
  }, [visibleOccurrence])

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

  async function onSubmit() {
    setLoadingButton(true)
    validateFields(async (err, values) => {
      if (err) {
        setLoadingButton(false)
        getFieldsError()
        return
      }

      const DataHoraInicio = _.get(values, 'DateDetailing')

      if (occurrence) {
        try {
          await updateTimelineOccurrence({
            ...values,
            DataHoraInicio,
            ControleHoraID,
          })
          setLoadingButton(false)
          openNotificationWithIcon(
            'success',
            'Ocorrência Atualizada com Sucesso.'
          )
          onClose()
        } catch (ex) {
        } finally {
          setLoadingButton(false)
        }
      } else {
        const EquipamentoID = idEquip
        try {
          await createNewTimelineOcurrence({
            ...values,
            DataHoraInicio,
            EquipamentoID,
          })
          openNotificationWithIcon(
            'success',
            'Ocorrência Inserida com Sucesso.'
          )
          setLoadingButton(false)
          onClose()
        } catch (ex) {
        } finally {
          setLoadingButton(false)
        }
      }
    })
  }

  const errorsObj = getFieldsError()
  let hasError = false
  Object.keys(errorsObj).forEach(field => {
    if (errorsObj[field] !== undefined) hasError = true
  })

  return (
    <div>
      <Drawer
        title={`${formatMessage({ id: 'occurrence.drawer.title' })}
         ${occurrence ? occurrence.ControleHoraID : ''}
        `}
        width={350}
        placement="right"
        onClose={onClose}
        visible={visibleOccurrence}
      >
        <Form>
          {occurrence ? (
            <>
              <Text>
                {formatMessage({ id: 'occurrence.label.equipment' })}:
              </Text>
              <FormItem>
                {getFieldDecorator('EquipamentoID', {
                  rules: [
                    {
                      required: true,
                      message: formatMessage({
                        id: 'equipment.tag.placeholder',
                      }),
                    },
                  ],
                })(<SelectEquipamentTag disabled />)}
              </FormItem>
            </>
          ) : null}

          <Text>{formatMessage({ id: 'occurrence.label.task' })}:</Text>
          <FormItem>
            {getFieldDecorator('FrenteID', {
              rules: [
                {
                  required: true,
                  message: formatMessage({ id: 'equipment.tag.placeholder' }),
                },
              ],
            })(<SelectOperationActivity />)}
          </FormItem>

          <Text>
            {formatMessage({ id: 'occurrence.label.currentlyOccurrence' })}
          </Text>
          <FormItem>
            {getFieldDecorator('OcorrenciaID', {
              rules: [
                {
                  required: true,
                  message: formatMessage({ id: 'equipment.tag.placeholder' }),
                },
              ],
            })(<SelectOperationOccurrence EquipamentoID={idEquip} />)}
          </FormItem>

          <Text>{formatMessage({ id: 'occurrence.label.operator' })}:</Text>
          <FormItem>
            {getFieldDecorator('OperadorID', {
              rules: [
                {
                  required: true,
                  message: formatMessage({ id: 'equipment.tag.placeholder' }),
                },
              ],
            })(<SelectUserOperator EquipamentoID={idEquip} />)}
          </FormItem>

          <Text>{formatMessage({ id: 'occurrence.label.date' })}:</Text>
          <FormItem>
            {getFieldDecorator('DateDetailing', {
              initialValue: moment.utc(dateStart),
              rules: [
                {
                  required: true,
                  message: formatMessage({ id: 'date.title' }),
                },
              ],
            })(
              <DatePicker
                showTime
                placeholder={formatMessage({ id: 'date.title' })}
              />
            )}
          </FormItem>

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

          <Text>{formatMessage({ id: 'occurrence.label.observation' })}:</Text>
          <FormItem>
            {getFieldDecorator('Observacao', {
              rules: [
                formatMessage({ id: 'occurrence.label.observation' }),
                {
                  required: true,
                  message: formatMessage({
                    id: 'occurrence.label.observation',
                  }),
                },
              ],
            })(
              <TextArea
                name="observation"
                className={styles.inputStyle}
                rows={3}
              ></TextArea>
            )}
          </FormItem>

          <Button
            className={styles.buttonActionOccurrence}
            type="primary"
            size="default"
            disabled={hasError}
            loading={LoadingButton}
            onClick={onSubmit}
          >
            {occurrence
              ? formatMessage({ id: 'occurrence.label.button.Update' })
              : formatMessage({ id: 'occurrence.label.button.Add' })}
          </Button>
        </Form>
      </Drawer>
    </div>
  )
}

const ModalOccurrence = Form.create({ name: 'ModalOccurrenceForm' })(
  ModalOccurrenceForm
)

export default memo(ModalOccurrence)

export function closeOcurrence() {
  return {
    type: `${modelOccurrence.namespace}/closeModal`,
  }
}

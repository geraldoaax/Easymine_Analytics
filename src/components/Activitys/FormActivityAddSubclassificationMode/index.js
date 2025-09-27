// eslint-disable-next-line @typescript-eslint/camelcase
// eslint-disable-next-line no-use-before-define
import React, { memo, useEffect, useContext, useState } from 'react'
import { formatMessage } from 'umi'
import { notification, Form, Input, Button, Spin } from 'antd'
import _ from 'lodash'

import { FlowContext } from '@/pages/Operation/controls/Flow/contexts/FlowContext'


import SelectDestinyForActivityGrouping from '@/components/Activitys/SelectDestinyForActivityGrouping'
import SelectSourceForActivityGrouping from '@/components/Activitys/SelectSourceForActivityGrouping'
import InputNumberJourneyDistance from '@/components/Activitys/InputNumberJourneyDistance'
import SelectMaterialTypeBinding from '@/components/Operations/SelectMaterialTypeBinding'
import SelectDestinySubclassification from '@/components/Subclassification/SelectDestinySubclassification'
import SelectSourceSubclassification from '@/components/Subclassification/SelectSourceSubclassification'
import { usePersistState } from '@/Hooks/usePersistState'

import { AddActivity } from './services/api'
import SelectActivityClassificationBinding from '../SelectActivityClassificationBinding'

const { TextArea } = Input

function FormActivityAddSubclassificationMode({
  frontType,
  situation,
  equipmentLoadingID,
  onClose = () => { },
  addDestination = false,
}) {
  const appcontext = useContext(FlowContext)
  const isInfra = _.get(appcontext.selectEquipamentMenu, 'isInfra', false)

  const [centroCustoClassificacaoID, setCentroCustoClassificacaoID] = useState(
    null
  )
  const [sourceSubclassificationID, setSourceSubclassificationID] = useState(
    null
  )
  const [destinySubclassificationID, setDestinySubclassificationID] = useState(
    null
  )

  const [material, setMaterial] = useState(null)
  const [origemID, setOrigemID] = useState(null)
  const [destinoID, setDestinoID] = useState(null)

  const [loading, setLoading] = useState(false)

  const [registerZeroDistance] = usePersistState(
    'registrar distancia zerada',
    false
  )

  const [registerSameDistance] = usePersistState(
    'registrar distancia igual',
    false
  )


  const [form] = Form.useForm()
  const { validateFields, setFieldsValue, getFieldValue } = form

  const FrenteTipoID = frontType,
    FrenteSituacaoID = situation,
    FrontProduction = FrenteTipoID === 1 && equipmentLoadingID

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

  function handleClose() {
    onClose && onClose()
  }

  async function handleOk() {
    setLoading(true)
    await validateFields()
      /// asyc para conseguir usar o await
      .then(async values => {
        if (!values.Description) {
          values.Description = '...'
        }
        if (!values.Codigo) {
          values.Codigo = '...'
        }

        /// Use await para aguardar o envio
        await AddActivity({
          ...values,
          Binding: 1,
          OrigemIDs: values.OrigemID,
          CentroCustoClassificacaoID: centroCustoClassificacaoID,
          equipmentLoadingID,
          FrenteSituacaoID,
          FrenteTipoID,
          AddDestination: addDestination,
          JourneyDistance: values.DistanciaCheio,
          DistanciaVazio: registerSameDistance ? values.DistanciaCheio : values.DistanciaVazio,
          DistanciaTotal: +values.DistanciaCheio + +(registerSameDistance ? values.DistanciaCheio : values.DistanciaVazio),
        }).then(response => {
          if (
            _.get(response, 'status') !== 401 &&
            _.get(response, 'status') !== 409
          ) {
            openNotificationWithIcon(
              'success',
              formatMessage({ id: 'activity.add.success' })
            )
            //form.resetFields()
            handleClose()
          }
        })
      })
      .catch(errorInfo => {
        openNotificationWithIcon(
          'error',
          formatMessage({ id: 'activity.add.error', errorInfo })
        )
        //form.resetFields()
      })
      .finally(() => {
        setLoading(false)
      })
  }
  useEffect(() => {
    if (isInfra && addDestination) {
      setCentroCustoClassificacaoID(8)
      setFieldsValue({ CentroCustoClassificacaoID: 8 })
    }

    setFieldsValue({
      DistanciaCheio: registerZeroDistance ? 0 : null,
      DistanciaVazio: registerZeroDistance ? 0 : null,
      // DistanciaTotal: registerZeroDistance ? 0 : null,
    })

    if (addDestination === true) {
      getSource()
    }
  }, [isInfra, addDestination])


  function getSource() {
    const result = appcontext.dataEquipamentsAll.filter(
      item => item.EquipamentoID === equipmentLoadingID
    )

    if (_.isArray(result)) {
      setOrigemID(_.get(_.first(result), 'OrigemID'))
      setSourceSubclassificationID(_.get(_.first(result), 'OrigemID'))
      setFieldsValue({
        OrigemID: _.get(_.first(result), 'OrigemID'),
        sourceSubclassification: _.get(_.first(result), 'OrigemID'),
      })
    }
  }

  return (
    <>
      <Form layout="vertical" form={form} name="FormActivityAdd">
        <Form.Item
          name="Description"
          label={formatMessage({ id: 'flow.description' })}
          hidden={FrontProduction}
          rules={[
            {
              required: !FrontProduction,
              message: '',
            },
            () => ({
              validator(_, value) {
                if (
                  (value &&
                    value !== undefined &&
                    value.toString().trim() !== '') ||
                  FrontProduction
                ) {
                  return Promise.resolve()
                }
                return Promise.reject(
                  new Error(
                    formatMessage({ id: 'activity.description.validation' })
                  )
                )
              },
            }),
          ]}
        >
          <TextArea
            name="Description"
            rows={1}
            maxLength={100}
            disabled={!!FrontProduction}
          ></TextArea>
        </Form.Item>

        <Form.Item
          name="OrigemID"
          label={formatMessage({ id: 'activity.label.source' })}
          hidden={addDestination}
          // hidden={!(FrenteTipoID === 1 && !addDestination)}
          rules={[
            {
              required: FrenteTipoID === 1 && !addDestination,
              message: formatMessage({
                id: 'activity.select.validationSource',
              }),
            },
          ]}
        >
          <SelectSourceForActivityGrouping
            onChange={(id, data) => {
              const selectedItem = data.find(item => item.OrigemID === id)
              setOrigemID(+selectedItem?.OrigemID)
              setSourceSubclassificationID(null)
              setDestinySubclassificationID(null)
              setMaterial(+selectedItem?.TipoMaterialID)
              // setCentroCustoClassificacao(null)
              setFieldsValue({
                DestinoID: null,
                sourceSubclassification: null,
                destinySubclassification: null,
                materialTypeID: +selectedItem?.TipoMaterialID,
                CentroCustoClassificacao: null,
              })
            }}
          />
        </Form.Item>

        <Form.Item
          name="sourceGrouping"
          label={formatMessage({ id: 'sourceGrouping.label' })}
          hidden={addDestination}
          rules={[
            {
              required: true,
              message: formatMessage({
                id: 'sourceSubclassification.validation',
              }),
            },
          ]}
        >
          <SelectSourceSubclassification
            disabled={!origemID}
            OrigemID={origemID}
            onChange={(id, data) => {
              const selectedItem = data.find(
                item => item.AgrupamentoOrigemID === id
              )
              setSourceSubclassificationID(selectedItem?.AgrupamentoOrigemID)
              // setCentroCustoClassificacao(null)
              setFieldsValue({
                CentroCustoClassificacao: null,
              })
            }}
          />
        </Form.Item>

        <Form.Item
          name="materialTypeID"
          label={formatMessage({ id: 'destiny.label.materialType' })}
          rules={[
            {
              required: true,
              message: formatMessage({
                id: 'activity.select.validationMaterialType',
              }),
            },
          ]}
        >
          <SelectMaterialTypeBinding
            disabled={!addDestination}
            TipoMaterialID={material}
            addDestination={addDestination}
            OrigemID={origemID}
            onChange={(id, data) => {
              let selectedItem = data.find(item => +item.TipoMaterialID === +id)
              setMaterial(+selectedItem?.TipoMaterialID || +id)
              // setCentroCustoClassificacao(null)
              setFieldsValue({
                CentroCustoClassificacao: null,
                materialTypeID: +selectedItem?.TipoMaterialID || +id, // Atualiza o valor do campo no formulário
              })
            }}
          />
        </Form.Item>
        <Form.Item
          name="DestinoID"
          label={formatMessage({ id: 'activity.label.destiny' })}
          hidden={!(FrenteTipoID === 1)}
          rules={[
            {
              required: FrenteTipoID === 1,
              message: formatMessage({
                id: 'activity.select.validationDestiny',
              }),
            },
          ]}
        >
          <SelectDestinyForActivityGrouping
            disabled={!material || !origemID}
            MaterialID={material}
            addDestination={addDestination}
            onChange={(id, data) => {
              let selectedItem = data.find(item => item.DestinoID === id)
              setFieldsValue({
                DestinoID: +selectedItem?.DestinoID,
                destinySubclassification: null,
                CentroCustoClassificacao: null,
              })
              setDestinoID(+selectedItem?.DestinoID)
              setDestinySubclassificationID(null)
              // setCentroCustoClassificacao(null)
            }}
          />
        </Form.Item>

        <Form.Item
          name="destinySubclassification"
          label={formatMessage({ id: 'destinyGrouping.label' })}
          rules={[
            {
              required: true,
              message: formatMessage({
                id: 'destinySubclassification.validation',
              }),
            },
          ]}
        >
          <SelectDestinySubclassification
            disabled={!destinoID}
            addDestination={addDestination}
            DestinoID={destinoID}
            onChange={(id, data) => {
              const selectedItem = data.find(
                item => item.AgrupamentoDestinoID === id
              )
              setFieldsValue({
                destinySubclassification: selectedItem?.AgrupamentoDestinoID,
                CentroCustoClassificacao: null,
              })
              setDestinySubclassificationID(selectedItem?.AgrupamentoDestinoID)
              // setCentroCustoClassificacao(null)
            }}
          />
        </Form.Item>

        <Form.Item
          name="CentroCustoClassificacao"
          label={formatMessage({ id: 'activity.label.classification' })}
          rules={[
            {
              required: true,
              message: formatMessage({
                id: 'activity.select.validationCostCenter',
              }),
            },
          ]}
        >
          <SelectActivityClassificationBinding
            onChange={id => {
              setCentroCustoClassificacaoID(id)
              setFieldsValue({ CentroCustoClassificacao: id })
            }}
            disabled={
              !sourceSubclassificationID ||
              !destinySubclassificationID ||
              !destinoID ||
              !material
            }
            SourceSubclassificationID={sourceSubclassificationID}
            addDestination={addDestination}
            binding={true}
            DestinySubclassificationID={destinySubclassificationID}
            MaterialID={material}
            DestinoID={destinoID}
            OrigemID={origemID}
          />
        </Form.Item>

        <Form.Item
          name="DistanciaCheio"
          label={formatMessage({ id: 'activity.label.fullDistance' })}
          rules={[
            {
              required: true,
              message: registerZeroDistance
                ? formatMessage({
                  id: 'activity.label.required.distance',
                })
                : formatMessage({
                  id: 'activity.label.required.notDistanceZero',
                }),
            },
          ]}
        >
          <InputNumberJourneyDistance
            Placeholder={formatMessage({
              id: 'activity.label.fullDistance',
            })}
            RegisterZeroDistance={registerZeroDistance}
          />
        </Form.Item>
        {!registerSameDistance && (
        <Form.Item
          name="DistanciaVazio"
          label={formatMessage({ id: 'activity.label.emptyDistance' })}
          rules={[
            {
              required: !registerSameDistance,
              message: registerZeroDistance
                ? formatMessage({
                  id: 'activity.label.required.distance',
                })
                : formatMessage({
                  id: 'activity.label.required.notDistanceZero',
                }),
            },
          ]}
        >
          <InputNumberJourneyDistance
            Placeholder={formatMessage({
              id: 'activity.label.emptyDistance',
            })}
            RegisterZeroDistance={registerZeroDistance}
          />
        </Form.Item>
        )}
        <Button
          key="submit"
          onClick={handleOk}
          type="primary"
          loading={loading}
        >
          {formatMessage({ id: 'component.titleButton.Save' })}
        </Button>
      </Form>
    </>
  )
}
export default memo(FormActivityAddSubclassificationMode)

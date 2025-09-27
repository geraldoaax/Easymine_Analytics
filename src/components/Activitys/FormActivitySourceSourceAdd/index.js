// eslint-disable-next-line @typescript-eslint/camelcase
// eslint-disable-next-line no-use-before-define
import React, { memo, useEffect, useContext, useState } from 'react'
import { formatMessage } from 'umi'
import { notification, Form, Input, Button, Spin } from 'antd'
import _ from 'lodash'

import { FlowContext } from '@/pages/Operation/controls/Flow/contexts/FlowContext'

import SelectActivityClassification from '@/components/Activitys/SelectActivityClassification'
import InputNumberJourneyDistance from '@/components/Activitys/InputNumberJourneyDistance'
import SelectMaterialType from '@/components/Operations/SelectMaterialType'

import { AddActivity } from './services/api'
import { SelectClient } from '@/components/Selects/SelectClient'
import { SelectAreaOrigem } from '@/components/Selects/SelectAreaOrigem'
import { SelectOrigemByArea } from '@/components/Selects/SelectOrigemByArea'

import { usePersistState } from '@/Hooks/usePersistState'

const { TextArea } = Input

function FormActivitySourceSourceAdd({
  frontType,
  situation,
  equipmentLoadingID,
  onClose = () => {},
  addDestination = false,
}) {
  const appcontext = useContext(FlowContext)
  const isInfra = _.get(appcontext.selectEquipamentMenu, 'isInfra', false)

  const [centroCustoClassificacaoID, setCentroCustoClassificacaoID] = useState(
    0
  )
  const [areaOrigemId, setAreaOrigemId] = useState(null)
  const [areaDestinoId, setAreaDestinoId] = useState(null)

  const [material, setMaterial] = useState(null)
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
  const { validateFields, setFieldsValue } = form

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

        // if (values.OrigemID === values.DestinoID) {
        //   return openNotificationWithIcon(
        //     'error',
        //     formatMessage({ id: 'activity.add.error' }),
        //     formatMessage({ id: 'activity.add.error.sameOriginDestiny' })
        //   )

        // }

        /// Use await para aguardar o envio
        await AddActivity({
          ...values,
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

  useEffect(() => {
    if (FrenteTipoID === 2) {
      setFieldsValue({ materialTypeID: 0 })
      setMaterial(0)
    }
  }, [FrenteTipoID])

  // useEffect(() => {
  //   getCenterCostServiceIDs()
  //     .then(({ Valor }) => {
  //       const ids = Valor.split(',').map(item => parseInt(item))
  //       setCenterCostServiceIDs(ids)
  //     })
  //     .catch(error => {
  //       console.log('getCenterCostServiceIDs error', error)
  //     })
  // }, [])

  function getSource() {
    const result = appcontext.dataEquipamentsAll.filter(
      item => item.EquipamentoID === equipmentLoadingID
    )
    if (_.isArray(result)) {
      setFieldsValue({
        OrigemID: _.get(_.first(result), 'OrigemID'),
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
          name="CentroCustoClassificacaoID"
          hidden={isInfra && addDestination}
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
          <SelectActivityClassification
            SectorID={appcontext.sector}
            blacklist={
              (isInfra && addDestination) || !addDestination
                ? []
                : ['INFRAESTRUTURA MINA']
            }
            whitelist={[]}
            onChange={id => {
              setCentroCustoClassificacaoID(id)
              setFieldsValue({
                OrigemID: null,
                DestinoID: null,
                materialTypeID: null,
              })
              setMaterial(null)
            }}
            onlyWithMaterial={FrenteTipoID === 1}
            disabled={isInfra && addDestination}
          />
        </Form.Item>

        {/* Manter o filtro de material antes do destino e origem */}

        <Form.Item
          name="materialTypeID"
          label={formatMessage({ id: 'destiny.label.materialType' })}
          rules={[
            {
              required: true,
            },
          ]}
        >
          <SelectMaterialType
            disabled={!centroCustoClassificacaoID}
            CentroCustoClassificacaoID={centroCustoClassificacaoID}
            onChange={id => {
              setMaterial(id)
              setFieldsValue({
                materialTypeID: id,
                DestinoID: null,
                OrigemID: null,
              })
            }}
          />
        </Form.Item>

        <Form.Item
          name="ClientID"
          label={formatMessage({ id: 'destiny.label.client' })}
          rules={[
            {
              required: true,
            },
          ]}
        >
          <SelectClient />
        </Form.Item>

        <Form.Item
          name="AreaOrigemID"
          label={formatMessage({ id: 'destiny.label.area.origem' })}
          rules={[
            {
              required: true,
            },
          ]}
        >
          <SelectAreaOrigem
            onChange={id => {
              setAreaOrigemId(id)
              setFieldsValue({
                OrigemID: null,
                AreaOrigemID: id,
              })
            }}
          />
        </Form.Item>

        <Form.Item
          name="OrigemID"
          label={formatMessage({ id: 'activity.label.source' })}
          rules={[
            {
              required: true,
            },
          ]}
        >
          <SelectOrigemByArea
            areaId={areaOrigemId}
            centerCostClassificationId={centroCustoClassificacaoID}
            materialId={material}
            disabled={!areaOrigemId || !material || !centroCustoClassificacaoID}
          />
        </Form.Item>

        <Form.Item
          name="AreaDestinoID"
          label={formatMessage({ id: 'destiny.label.area.destiny' })}
          rules={[
            {
              required: true,
            },
          ]}
        >
          <SelectAreaOrigem
            onChange={id => {
              setAreaDestinoId(id)
              setFieldsValue({
                DestinoID: null,
                AreaDestinoID: id,
              })
            }}
          />
        </Form.Item>

        <Form.Item
          name="DestinoID"
          label={formatMessage({ id: 'activity.label.destiny' })}
          rules={[
            {
              required: true,
            },
          ]}
        >
          <SelectOrigemByArea
            areaId={areaDestinoId}
            centerCostClassificationId={centroCustoClassificacaoID}
            materialId={material}
            disabled={
              !areaDestinoId || !material || !centroCustoClassificacaoID
            }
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
        {/* <Form.Item
          name="DistanciaTotal"
          label={formatMessage({ id: 'activity.label.totalDistance' })}
          rules={[
            {
              required: true,
              message: formatMessage({
                id: 'activity.label.required.distance',
              }),
            },
          ]}
        >
          <InputNumberJourneyDistance
            Placeholder={formatMessage({
              id: 'activity.label.totalDistance',
            })}
            RegisterZeroDistance={registerZeroDistance}
          />
        </Form.Item> */}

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
export default memo(FormActivitySourceSourceAdd)

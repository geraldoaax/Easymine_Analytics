// eslint-disable-next-line @typescript-eslint/camelcase
// eslint-disable-next-line no-use-before-define
import React, { memo, useEffect, useContext, useState } from 'react'
import { formatMessage } from 'umi'
import { notification, Form, Input, Button, Spin } from 'antd'
import _ from 'lodash'

import { ActivityContext } from '@/pages/Operation/registers/Activity/contexts/ActivityContext'

import SelectActivityClassification from '@/components/Activitys/SelectActivityClassification'
import SelectActivitySituation from '@/components/Activitys/SelectActivitySituation'
import SelectActivityType from '@/components/Activitys/SelectActivityType'
import SelectDestinyForActivity from '@/components/Activitys/SelectDestinyForActivity'
import SelectSourceForActivity from '@/components/Activitys/SelectSourceForActivity'
import InputNumberJourneyDistance from '@/components/Activitys/InputNumberJourneyDistance'
import SelectMaterialType from '@/components/Operations/SelectMaterialType'
import SelectEquipamentTag from '@/components/SelectEquipamentTag'
import { TUseState } from '@/types'
import { usePersistState } from '@/Hooks/usePersistState'

import { AddActivity } from './services/api'

const { TextArea } = Input

function FormActivityProductionAdd({
  frontType,
  situation,
  onClose = () => {},
  addDestination = false,
}) {
  const appcontext = useContext(ActivityContext)

  const [centroCustoClassificacaoID, setCentroCustoClassificacaoID] = useState(
    0
  )

  const [material, setMaterial] = useState(null)
  const [equipment, setEquipment] = useState(null)
  /**
   * @type {TUseState<number|number[]|null>}
   */
  const [origemId, setOrigemId] = useState(null)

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
    FrontProduction = FrenteTipoID === 1 && equipment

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
    setCentroCustoClassificacaoID(0)
    setMaterial(null)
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

        await AddActivity({
          ...values,
          OrigemIDs: JSON.stringify(
            Array.isArray(origemId) ? origemId : [origemId]
          ),
          equipment,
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
            form.resetFields()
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
    if (addDestination) {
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
  }, [addDestination])

  useEffect(() => {
    if (FrenteTipoID === 2) {
      setFieldsValue({ materialTypeID: 0 })
      setMaterial(0)
    }
  }, [FrenteTipoID])

  function getSource() {
    const result = appcontext.dataEquipamentsAll.filter(
      item => item.EquipamentoID === equipment
    )
    if (_.isArray(result)) {
      setFieldsValue({
        OrigemID: _.get(_.first(result), 'OrigemID'),
      })
    }
  }

  //if (loading === true) return <Spin />
  return (
    <>
      <Form layout="vertical" form={form} name="ora">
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
          name="EquipamentTag"
          disabled={false}
          label={formatMessage({
            id: 'equipment.tag.placeholder',
          })}
          rules={[{ required: true }]}
        >
          <SelectEquipamentTag
            onChange={value => {
              setEquipment(value)
            }}
            autoSelect
            SetorID={appcontext.setorId ?? -1}
            EquipamentoTipoRastreamentoID={-1}
          />
        </Form.Item>

        <Form.Item
          name="CentroCustoClassificacaoID"
          hidden={addDestination}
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
            SectorID={appcontext.setorId}
            // blacklist={FrenteTipoID === 2 ? [] : ['INFRAESTRUTURA MINA']}
            blacklist={
              addDestination || !addDestination ? [] : ['INFRAESTRUTURA MINA']
            }
            onChange={id => {
              setCentroCustoClassificacaoID(id)
              setFieldsValue({
                OrigemID: addDestination ? getFieldValue('OrigemID') : null,
                DestinoID: null,
                materialTypeID: FrenteTipoID === 2 ? 0 : null,
              })
              setMaterial(FrenteTipoID === 2 ? 0 : null)
            }}
            onlyWithMaterial={FrenteTipoID === 1}
            disabled={addDestination}
          />
        </Form.Item>

        {/* Manter o filtro de material antes do destino e origem */}

        <Form.Item
          name="materialTypeID"
          label={formatMessage({ id: 'destiny.label.materialType' })}
          hidden={FrenteTipoID === 2}
          rules={[
            {
              required: !(FrenteTipoID === 2),
              message: formatMessage({
                id: 'activity.select.validationMaterialType',
              }),
            },
          ]}
        >
          <SelectMaterialType
            disabled={!centroCustoClassificacaoID || !equipment}
            CentroCustoClassificacaoID={centroCustoClassificacaoID}
            onChange={id => {
              setMaterial(id)
              setFieldsValue({
                materialTypeID: id,
                DestinoID: null,
                OrigemID: addDestination ? getFieldValue('OrigemID') : null,
              })
            }}
          />
        </Form.Item>

        <Form.Item
          name="OrigemID"
          label={formatMessage({ id: 'activity.label.source' })}
          hidden={!(FrenteTipoID === 1 && !addDestination)}
          rules={[
            {
              required: FrenteTipoID === 1 && !addDestination,
              message: formatMessage({
                id: 'activity.select.validationSource',
              }),
            },
          ]}
        >
          <SelectSourceForActivity
            disabled={
              FrenteTipoID !== 1 || !centroCustoClassificacaoID || !equipment
            }
            CentroCustoClassificacaoID={centroCustoClassificacaoID}
            MaterialID={FrenteTipoID === 1 && material ? material : null}
            onChange={id => {
              setOrigemId(id)
              setFieldsValue({
                OrigemID: id,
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
          <SelectDestinyForActivity
            disabled={
              FrenteTipoID !== 1 || !centroCustoClassificacaoID || !equipment
            }
            CentroCustoClassificacaoID={centroCustoClassificacaoID}
            MaterialID={FrenteTipoID === 1 && material ? material : null}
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
export default memo(FormActivityProductionAdd)

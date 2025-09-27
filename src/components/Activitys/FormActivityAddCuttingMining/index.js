// eslint-disable-next-line @typescript-eslint/camelcase
// eslint-disable-next-line no-use-before-define
import React, { memo, useEffect, useContext, useState } from 'react'
import { formatMessage } from 'umi'
import { notification, Form, Input, Button } from 'antd'
import _ from 'lodash'

import { FlowContext } from '@/pages/Operation/controls/Flow/contexts/FlowContext'

import SelectActivityClassification from '@/components/Activitys/SelectActivityClassification'
import SelectDestinyForActivity from '@/components/Activitys/SelectDestinyForActivity'
import SelectSourceForActivity from '@/components/Activitys/SelectSourceForActivity'
import InputNumberJourneyDistance from '@/components/Activitys/InputNumberJourneyDistance'
import SelectMaterialType from '@/components/Operations/SelectMaterialType'
import { usePersistState } from '@/Hooks/usePersistState'

import { TUseState } from '@/types'

import {
  AddActivity,
  getCenterCostServiceIDs,
  getSources,
} from './services/api'
import { SelectMultDestiny } from './components/SelectMultDestiny'

const { TextArea } = Input

function FormActivityAddCuttingMining({
  frontType,
  situation,
  equipmentLoadingID,
  onClose = () => { },
  addDestination = false,
  isSelectCuttingMiningEnabled = true,
}) {
  const appcontext = useContext(FlowContext)
  const isInfra = _.get(appcontext.selectEquipamentMenu, 'isInfra', false)

  const [centroCustoClassificacaoID, setCentroCustoClassificacaoID] = useState(
    0
  )
  const [centerCostServiceIDs, setCenterCostServiceIDs] = useState([])

  const [material, setMaterial] = useState(null)
  const [loading, setLoading] = useState(false)

  /**
   * @type {TUseState<number|number[]|null>}
   */
  const [origemId, setOrigemId] = useState(null)

  const [destinies, setDestinies] = useState([])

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

        const _destinies = addDestination
          ? destinies.filter(item => item?.destinyId)
          : destinies

        const invalidDestinies = !!_destinies.find(item => !item?.destinyId)

        if (invalidDestinies) {
          openNotificationWithIcon(
            'error',
            formatMessage({ id: 'activity.destiny.validation' })
          )
          setLoading(false)
          return
        }

        if (_destinies.length === 0) {
          openNotificationWithIcon(
            'error',
            formatMessage({ id: 'activity.destiny.validation' })
          )
          setLoading(false)
          return
        }

        let _origens = Array.isArray(origemId) ? origemId : [origemId]

        if (addDestination) {
          _origens = _origens.filter(origemId =>
            _destinies.find(destiny => destiny.sourceId === origemId)
          )
        }

        if (_origens.length === 0) {
          openNotificationWithIcon(
            'error',
            formatMessage({ id: 'activity.source.validation' })
          )
          setLoading(false)
          return
        }

        /// Use await para aguardar o envio
        await AddActivity({
          ...values,
          OrigemIDs: JSON.stringify(_origens),
          equipmentLoadingID,
          FrenteSituacaoID,
          FrenteTipoID,
          AddDestination: addDestination,
          DestinoIDs: JSON.stringify(_destinies),
          DestinoID: null,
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

  useEffect(() => {
    getCenterCostServiceIDs()
      .then(({ Valor }) => {
        const ids = Valor.split(',').map(item => parseInt(item))
        setCenterCostServiceIDs(ids)
      })
      .catch(error => {
        console.log('getCenterCostServiceIDs error', error)
      })
  }, [])

  function getSource() {
    getSources(equipmentLoadingID)
      .then(origenIds => {
        if (Array.isArray(origenIds)) {
          setOrigemId(origenIds)
          setFieldsValue({ OrigemID: origenIds })
        }
      })
      .catch(error => {
        console.log('getSources error', error)
        openNotificationWithIcon(
          'error',
          formatMessage({ id: 'activity.source.get.error', error })
        )
      })

    // const result = appcontext.dataEquipamentsAll.filter(
    //   item => item.EquipamentoID === equipmentLoadingID
    // )
    // if (_.isArray(result)) {
    //   setFieldsValue({
    //     OrigemID: _.get(_.first(result), 'OrigemID'),
    //   })
    // }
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
            // blacklist={FrenteTipoID === 2 ? [] : ['INFRAESTRUTURA MINA']}
            blacklist={
              (isInfra && addDestination) || !addDestination
                ? []
                : ['INFRAESTRUTURA MINA']
            }
            whitelist={FrenteTipoID === 2 ? centerCostServiceIDs : []}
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
            disabled={isInfra && addDestination}
            origemId={addDestination ? getFieldValue('OrigemID') : null}
          />
        </Form.Item>

        {/* Manter o filtro de material antes do destino e origem */}

        <Form.Item
          name="materialTypeID"
          label={formatMessage({ id: 'destiny.label.materialType' })}
          hidden={FrenteTipoID === 2 || isSelectCuttingMiningEnabled}
          rules={[
            {
              required: !(FrenteTipoID === 2 || isSelectCuttingMiningEnabled),
              message: formatMessage({
                id: 'activity.select.validationMaterialType',
              }),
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
            disabled={FrenteTipoID !== 1 || !centroCustoClassificacaoID}
            CentroCustoClassificacaoID={centroCustoClassificacaoID}
            MaterialID={
              FrenteTipoID === 1 && !isSelectCuttingMiningEnabled && material
                ? material
                : null
            }
            enableCuttingMiningMode={true}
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
          label={
            addDestination
              ? formatMessage({ id: 'activity.optional.destinies' })
              : formatMessage({ id: 'activity.label.destiny' })
          }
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
          {/* <SelectDestinyForActivity
            disabled={FrenteTipoID !== 1 || !centroCustoClassificacaoID}
            CentroCustoClassificacaoID={centroCustoClassificacaoID}
            MaterialID={FrenteTipoID === 1 && !isSelectCuttingMiningEnabled && material ? material : null}

          /> */}
          <SelectMultDestiny
            origenIds={origemId || []}
            CentroCustoClassificacaoID={centroCustoClassificacaoID}
            onChange={items => {
              setDestinies(items)
            }}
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
export default memo(FormActivityAddCuttingMining)

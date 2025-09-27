import {
  Modal,
  Button,
  notification,
  Typography,
  Row,
  Col,
  Form,
  Badge,
} from 'antd'

import React, { useContext, useState, useEffect } from 'react'
import { formatMessage } from 'umi'

import { ReportContext } from '@/pages/Operation/reports/Incontingency/Context/ReportContext'
import { usePersistState } from '@/Hooks/usePersistState'

import SelectActivityClassification from '@/components/Activitys/SelectActivityClassification'
import SelectDestinyForActivity from '@/components/Activitys/SelectDestinyForActivity'
import SelectSourceForActivity from '@/components/Activitys/SelectSourceForActivity'
import SelectFrontActivity from '@/components/Activitys/SelectFrontActivity'
import InputNumberJourneyDistance from '@/components/Activitys/InputNumberJourneyDistance'
import SelectMaterialType from '@/components/Operations/SelectMaterialType'

import SelectEquipamentTag from '@/components/SelectEquipamentTag'

import { handleAddActivityOk } from './../../ModalEditActivity/functions/index'

import styles from './index.less'
import { fetchFrontBatch } from '../Services/api'

import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import moment from 'moment'

const { Text } = Typography

const Title = () => {
  return (
    <Row className={styles.title}>
      <Text strong className={styles.titleText}>
        {`${formatMessage({
          id: 'report.ciclo.incontigency.editactivity.title',
        })}`}
      </Text>
    </Row>
  )
}

export const CycleChangeActivity = () => {
  const [data, setData] = useState({})
  const [loading, setLoading] = useState(false)
  const appcontext = useContext(ReportContext)
  const [form1] = Form.useForm()
  const [form2] = Form.useForm()

  const [centroCustoClassificacaoID, setCentroCustoClassificacaoID] = useState(
    null
  )
  const [material, setMaterial] = useState(null)
  const [origem, setOrigem] = useState(null)
  const [destino, setDestino] = useState(null)
  const [activityCount, setActivityCount] = useState(0)

  const [DMT, setDMT] = useState(0)
  const [distanceEmpty, setDistanceEmpty] = useState(0)
  const [dataFim, setDataFim] = useState(null)
  const [dataInicio, setDataInicio] = useState(null)
  const [frenteSituacaoID, setFrenteSituacaoID] = useState(-1)

  const [controlActivityAdd, setControlActivityAdd] = useState(false)
  const FrenteTipoID = 1
  const [registerZeroDistance] = usePersistState(
    'registrar distancia zerada',
    false
  )

  const [registerSameDistance] = usePersistState(
    'registrar distancia igual',
    false
  )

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

  const handleClose = () => {
    form1.resetFields()
    form2.resetFields()

    setCentroCustoClassificacaoID(null)
    setMaterial(null)
    setOrigem(null)
    setDestino(null)
    setActivityCount(0)
    resetinfoActivity()

    setControlActivityAdd(false)
    appcontext.setMoChangeActivity(false)
  }

  const resetinfoActivity = () => {
    setDMT(0)
    setDistanceEmpty(0)
    setDataInicio(null)
    setDataFim(null)
    setFrenteSituacaoID(-1)
  }

  const onOK = async () => {
    //setLoading(true)
    await form2
      .validateFields()
      .then(async values => {
        if (+values.FrenteID === 0) {
          openNotificationWithIcon(
            'error',
            formatMessage({ id: 'controllHourEdit.error.frontid' })
          )
          const error = new Error('Erro')
          throw error // Lançar a exceção
        }
        const response = await fetchFrontBatch({
          ...values,
          Observacao: values.Observacao || '',
          CicloIDs: appcontext.selectedRowKeys,
          ControleHorasBascula: appcontext.selectedControleHoraIDs,
          DistanciaVazio: registerSameDistance ? values.JourneyDistance : values.DistanciaVazio,
          DistanciaTotal: +values.JourneyDistance + +(registerSameDistance ? values.JourneyDistance : values.DistanciaVazio),
        })

        if (
          response.message ===
          'report.incontingency.editfront.cycle.batch.success'
        ) {
          openNotificationWithIcon(
            'success',
            formatMessage({
              id: 'report.incontingency.editfront.cycle.batch.success',
            })
          )
          handleClose()
          appcontext.Search()
        }
      })
      .catch(errorInfo => {
        form2.getFieldsError()
        openNotificationWithIcon(
          'error',
          formatMessage({
            id: 'report.incontingency.editfront.cycle.batch.error',
          })
        )
      })

    setLoading(false)
  }

  useEffect(() => {
    form1.setFieldsValue({
      JourneyDistance: registerZeroDistance ? 0 : null,
      DistanciaVazio: registerZeroDistance ? 0 : null,
      // DistanciaTotal: registerZeroDistance ? 0 : null,
    })
  }, [])

  const newActivity = !activityCount && origem && destino && material
  return (
    data && (
      <Modal
        title={<Title />}
        onCancel={handleClose}
        width={800}
        open={appcontext.moChangeActivity}
        footer={[
          <Button
            key="back"
            onClick={handleClose}
            disabled={loading}
            className={styles.button}
          >
            {formatMessage({ id: 'component.titleButton.Return' })}
          </Button>,
          <Button
            key="submit"
            type="primary"
            disabled={loading}
            loading={loading}
            onClick={() => {
              if (!loading) {
                setLoading(true)
                onOK()
              }
            }}
          >
            {formatMessage({ id: 'button.ok' })}
          </Button>,
        ]}
      >
        <Form
          layout="vertical"
          form={form1}
          name="IcontigencyActivityCreateForm"
        >
          <Form.Item
            name="CentroCustoClassificacaoID"
            label={formatMessage({ id: 'activity.label.classification' })}
            disable={true}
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
              onChange={id => {
                setCentroCustoClassificacaoID(id)
                form1.setFieldsValue({
                  CentroCustoClassificacaoID: id,
                  OrigemID: null,
                  DestinoID: null,
                  materialTypeID: FrenteTipoID === 2 ? 0 : null,
                })
                form2.setFieldsValue({
                  FrenteID: null,
                  Count: 0,
                })
                resetinfoActivity()
                setMaterial(FrenteTipoID === 2 ? 0 : null)
              }}
              SectorID={
                appcontext.sectorSearch != 0 ? appcontext.sectorSearch : null
              }
            />
          </Form.Item>

          <Row gutter={16}>
            <Col span={8}>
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
                  CentroCustoClassificacaoID={centroCustoClassificacaoID}
                  onChange={id => {
                    setMaterial(id)
                    form1.setFieldsValue({
                      materialTypeID: id,
                      DestinoID: null,
                      OrigemID: null,
                      FrenteID: null,
                    })
                    form2.setFieldsValue({
                      FrenteID: null,
                      Count: 0,
                    })
                    resetinfoActivity()
                  }}
                />
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item
                name="OrigemID"
                label={formatMessage({ id: 'activity.label.source' })}
                hidden={!(FrenteTipoID === 1)}
                rules={[
                  {
                    required: FrenteTipoID === 1,
                    message: formatMessage({
                      id: 'activity.select.validationSource',
                    }),
                  },
                ]}
              >
                <SelectSourceForActivity
                  showCutMiningFront
                  CentroCustoClassificacaoID={centroCustoClassificacaoID}
                  MaterialID={
                    FrenteTipoID === 1 && material ? material : material
                  }
                  SectorID={
                    appcontext.sectorSearch != 0
                      ? appcontext.sectorSearch
                      : null
                  }
                  onChange={id => {
                    setOrigem(id)
                    form1.setFieldsValue({
                      OrigemID: id,
                    })
                    form2.setFieldsValue({
                      FrenteID: null,
                      Count: 0,
                    })
                    resetinfoActivity()
                  }}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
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
                  CentroCustoClassificacaoID={centroCustoClassificacaoID}
                  MaterialID={
                    FrenteTipoID === 1 && material ? material : material
                  }
                  onChange={id => {
                    setDestino(id)
                    form1.setFieldsValue({
                      DestinoID: id,
                    })
                    form2.setFieldsValue({
                      FrenteID: null,
                      Count: 0,
                    })
                    resetinfoActivity()
                  }}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={8}>
              {newActivity && (
                <Form.Item
                  name="JourneyDistance"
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
              )}
            </Col>
            <Col span={8}>
              {newActivity && !registerSameDistance && (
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
            </Col>
            <Col span={8}>
              {newActivity && (
                <Form.Item
                  name="equipment"
                  disabled={false}
                  label={formatMessage({
                    id: 'equipment.tag.placeholder',
                  })}
                  rules={[{ required: true }]}
                >
                  <SelectEquipamentTag
                    onChange={value => {
                      form1.setFieldsValue({
                        equipment: value,
                      })
                    }}
                    autoSelect
                    SectorID={
                      appcontext.sectorSearch != 0
                        ? appcontext.sectorSearch
                        : null
                    }
                    EquipamentoTipoRastreamentoID={-1}
                  />
                </Form.Item>
              )}
            </Col>
            <Col span={6}>
              <Form.Item name="ButtonSend">
                {newActivity && (
                  <Button
                    onClick={() => {
                      handleAddActivityOk(
                        setLoading,
                        form1,
                        setControlActivityAdd
                      )
                    }}
                    className="button-layout-darkblue"
                    style={{ marginTop: '32px' }}
                    disabled={loading}
                  >
                    {formatMessage({
                      id: 'activity.button.register',
                    })}
                  </Button>
                )}
              </Form.Item>
            </Col>
          </Row>
        </Form>
        <Form
          layout="vertical"
          form={form2}
          name="IcontigencyActivityCreateForm"
        >
          <Row gutter={24}>
            <Col span={16}>
              <Form.Item
                name="FrenteID"
                label={formatMessage({ id: 'activity.label.frontID' })}
                hidden={!(FrenteTipoID === 1)}
                rules={[
                  {
                    required: true,
                    message: formatMessage({
                      id: 'activity.select.validationFrontID',
                    }),
                  },
                ]}
              >
                <SelectFrontActivity
                  disabled={!origem && !destino}
                  CentroCustoClassificacaoID={centroCustoClassificacaoID}
                  OrigemID={origem}
                  DestinoID={destino}
                  ControlActivityAdd={controlActivityAdd}
                  onChange={(id, data) => {
                    const filteredData = data.filter(
                      item => item.FrenteID === id
                    )

                    form2.setFieldsValue({
                      FrenteID: id,
                      EquipamentoCargaID: filteredData[0]?.EquipamentoCargaID,
                    })

                    setDMT(filteredData[0]?.DMT ? filteredData[0]?.DMT : 0)
                    setDistanceEmpty(
                      filteredData[0]?.DistanciaVazia
                        ? filteredData[0]?.DistanciaVazia
                        : 0
                    )
                    setDataInicio(
                      filteredData[0]?.DataInicio
                        ? filteredData[0]?.DataInicio
                        : null
                    )
                    setDataFim(
                      filteredData[0]?.DataFim ? filteredData[0]?.DataFim : null
                    )
                    setFrenteSituacaoID(
                      filteredData[0]?.FrenteSituacaoID
                        ? filteredData[0]?.FrenteSituacaoID
                        : null
                    )
                  }}
                  OnLenght={tam => {
                    setActivityCount(tam ? tam : 0)
                    setControlActivityAdd(false)
                    form2.setFieldsValue({
                      Count: tam,
                    })
                  }}
                />
              </Form.Item>
            </Col>
            <Col span={1}>
              <Form.Item name="Count">
                <Badge showZero count={activityCount} color="#ffbf00"></Badge>
              </Form.Item>
            </Col>
            <Form.Item name="EquipamentoCargaID"></Form.Item>
          </Row>
          <Row>
            {distanceEmpty !== 0 && (
              <Col span={6}>
                <Form.Item style={{ color: '#ffbf00' }}>
                  <strong>
                    {formatMessage({ id: 'activity.info.emptyDistance' })}{' '}
                  </strong>
                  <span>{distanceEmpty}</span>
                </Form.Item>
              </Col>
            )}
            {DMT !== 0 && (
              <Col span={6}>
                <Form.Item style={{ color: '#ffbf00' }}>
                  <strong>{formatMessage({ id: 'activity.info.DMT' })} </strong>
                  <span>{DMT}</span>
                </Form.Item>
              </Col>
            )}

            {dataInicio && (
              <Col span={6}>
                <Form.Item style={{ color: '#ffbf00' }}>
                  <strong>
                    {formatMessage({ id: 'activity.info.datainicio' })}
                  </strong>

                  <span>
                    {moment.utc(dataInicio).format(getDefaultDateTimeFormat())}
                  </span>
                </Form.Item>
              </Col>
            )}

            {dataFim && (
              <Col span={6}>
                <Form.Item style={{ color: '#ffbf00' }}>
                  <strong>
                    {formatMessage({ id: 'activity.info.datafim' })}
                  </strong>
                  <span>
                    {moment.utc(dataFim).format(getDefaultDateTimeFormat())}
                  </span>
                </Form.Item>
              </Col>
            )}

            {frenteSituacaoID != -1 && (
              <Col span={5}>
                <Form.Item style={{ color: '#ffbf00' }}>
                  <strong>
                    {formatMessage({ id: 'activity.info.situation' })}
                  </strong>
                  <span>
                    {frenteSituacaoID
                      ? formatMessage({ id: 'activity.info.situation.active' })
                      : formatMessage({
                          id: 'activity.info.situation.inactive',
                        })}
                  </span>
                </Form.Item>
              </Col>
            )}
          </Row>
        </Form>
      </Modal>
    )
  )
}

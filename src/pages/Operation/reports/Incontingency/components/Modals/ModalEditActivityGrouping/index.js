import React, { useState, memo, useEffect, useContext } from 'react'
import { formatMessage } from 'umi'
import { Modal, Input, Form, Button, Row, Col, Badge } from 'antd'
import _ from 'lodash'
import {
  CompassOutlined,
  DeleteOutlined,
  RollbackOutlined,
} from '@ant-design/icons'

import { ActivityEditorContext } from '@/pages/Operation/reports/Incontingency/Context/ActivityEditorContext'
import { ReportContext } from '@/pages/Operation/reports/Incontingency/Context/ReportContext'
import { usePersistState } from '@/Hooks/usePersistState'

import SelectActivityClassification from '@/components/Activitys/SelectActivityClassification'
import SelectDestinyForActivity from '@/components/Activitys/SelectDestinyForActivity'
import SelectSourceForActivity from '@/components/Activitys/SelectSourceForActivity'
import SelectSourceForActivityGrouping from '@/components/Activitys/SelectSourceForActivityGrouping'
import SelectSourceSubclassification from '@/components/Subclassification/SelectSourceSubclassification'
import SelectMaterialTypeBinding from '@/components/Operations/SelectMaterialTypeBinding'
import SelectDestinyForActivityGrouping from '@/components/Activitys/SelectDestinyForActivityGrouping'
import SelectDestinySubclassification from '@/components/Subclassification/SelectDestinySubclassification'
import SelectActivityClassificationBinding from '@/components/Activitys/SelectActivityClassificationBinding'

import SelectFrontActivity from '@/components/Activitys/SelectFrontActivity'
import InputNumberJourneyDistance from '@/components/Activitys/InputNumberJourneyDistance'
import SelectMaterialType from '@/components/Operations/SelectMaterialType'
import SelectUserOperator from '@/components/Users/SelectUserOperator'
import SelectEquipamentTag from '@/components/SelectEquipamentTag'
import SelectJustifyCycle from '@/components/SelectJustifyCycle'

import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import moment from 'moment'

import {
  handleExcludeDisregard,
  handleAddActivityOk,
  handleEditActivityCycleOk,
  setDefaultValues,
  handleConsiderCycle,
} from './functions/index'

const { TextArea } = Input

function ModalEditActivity() {
  const [form1] = Form.useForm()
  const [form2] = Form.useForm()

  const {
    record,
    visibleModalActivityEditorGrouping,
    updateVisibleModalActivityEditorGrouping,
  } = useContext(ActivityEditorContext)

  const { LoadByCyclo, UpdateFullData, deleteByCyclo } = useContext(
    ReportContext
  )

  const Delete = () => {
    deleteByCyclo(record.CicloID)
  }

  const Search = () => {
    LoadByCyclo(record)
  }

  const [loading, setLoading] = useState(false)
  const [centroCustoClassificacaoID, setCentroCustoClassificacaoID] = useState(
    record?.CentroCustoClassificacaoID
  )
  const [material, setMaterial] = useState(+record?.MaterialID)
  const [origemID, setOrigemID] = useState(+record?.FrenteLocalOrigemID)
  const [destinoID, setDestinoID] = useState(+record?.FrenteLocalDestinoID)
  const [activityCount, setActivityCount] = useState(0)
  const [DMT, setDMT] = useState(0)
  const [distanceEmpty, setDistanceEmpty] = useState(0)
  const [dataFim, setDataFim] = useState(null)
  const [dataInicio, setDataInicio] = useState(null)
  const [frenteSituacaoID, setFrenteSituacaoID] = useState(-1)

  const [sourceSubclassificationID, setSourceSubclassificationID] = useState(
    null
  )
  const [destinySubclassificationID, setDestinySubclassificationID] = useState(
    null
  )

  const [controlActivityAdd, setControlActivityAdd] = useState(false)
  const [open, setOpen] = useState(false)

  const [registerZeroDistance] = usePersistState(
    'registrar distancia zerada',
    false
  )

  const [registerSameDistance] = usePersistState(
    'registrar distancia igual',
    false
  )

  const FrenteTipoID = 1

  const showModal = () => {
    setOpen(true)
  }

  const hideModal = () => {
    setOpen(false)
  }

  const resetinfoActivity = () => {
    setDMT(0)
    setDistanceEmpty(0)
    setDataInicio(null)
    setDataFim(null)
    setFrenteSituacaoID(-1)
  }

  const resetFields = () => {
    setCentroCustoClassificacaoID(null)
    setMaterial(null)
    setOrigemID(null)
    setDestinoID(null)
    setSourceSubclassificationID(null)
    setDestinySubclassificationID(null)
    resetinfoActivity()
    setActivityCount(0) // Adicionar isso
    setControlActivityAdd(false) // Adicionar isso
    form1.setFieldsValue({})
    form2.setFieldsValue({})
    form1.resetFields()
    form2.resetFields()
  }

  function handleCancel() {
    resetFields()
    updateVisibleModalActivityEditorGrouping(null)
  }

  useEffect(() => {
    if (visibleModalActivityEditorGrouping) {
      setDefaultValues(form1, form2, record)
      form1.setFieldsValue({
        JourneyDistance: registerZeroDistance ? 0 : null,
        DistanciaVazio: registerZeroDistance ? 0 : null,
        // DistanciaTotal: registerZeroDistance ? 0 : null,
      })
    }
  }, [visibleModalActivityEditorGrouping])

  return (
    <>
      <Modal
        key={record?.CicloID || 'modal'} // Adicionar esta linha
        title={`${formatMessage({
          id: 'report.incontingency.title.activityeditor.report',
        })} ${record?.CICLOID}`}
        width={830}
        open={visibleModalActivityEditorGrouping}
        onCancel={handleCancel}
        footer={[
          <Button
            key="cancel"
            loading={loading}
            onClick={handleCancel}
            className="button-layout-darkblue"
          >
            {formatMessage({ id: 'expressions.cancel' })}
          </Button>,
          <>
            {record?.disregard == true ? (
              <Button
                onClick={() => {
                  handleConsiderCycle(record, setLoading, handleCancel, Search)
                }}
                className="button-layout-darkblue"
                icon={<RollbackOutlined />}
              >
                {formatMessage({ id: 'expressions.consider' })}
              </Button>
            ) : (
              <Button
                onClick={showModal}
                className="button-layout-darkblue"
                icon={<DeleteOutlined />}
              >
                {formatMessage({ id: 'expressions.exclude' })}
              </Button>
            )}
          </>,
          <Modal
            title={formatMessage({ id: 'expressions.exclude' })}
            open={open}
            onOk={() => {
              handleExcludeDisregard(
                record,
                setLoading,
                setOpen,
                handleCancel,
                Delete
              )
            }}
            onCancel={hideModal}
            okText={formatMessage({ id: 'expressions.yes' })}
            cancelText={formatMessage({ id: 'expressions.no' })}
          >
            {formatMessage({
              id: 'report.incontingency.message.activityeditor.exclude',
            })}
          </Modal>,
          <>
            {!record?.disregard == true && (
              <Button
                key="ok"
                type="primary"
                loading={loading}
                onClick={() => {
                  handleEditActivityCycleOk(
                    record,
                    form2,
                    setLoading,
                    UpdateFullData,
                    Search,
                    handleCancel
                  )
                }}
              >
                {formatMessage({
                  id: 'production.ciclo.changeActivity.button.confirm',
                })}
              </Button>
            )}
          </>,
        ]}
      >
        <Form
          layout="vertical"
          form={form1}
          name="IcontigencyActivityCreateForm"
        >
          <Row gutter={24}>
            <Col span={8}>
              <Form.Item
                name="OrigemID"
                label={formatMessage({ id: 'activity.label.source' })}
                // hidden={!(FrenteTipoID === 1 && !addDestination)}
                rules={[
                  {
                    required: FrenteTipoID === 1,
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
                    setCentroCustoClassificacaoID(null)
                    form1.setFieldsValue({
                      DestinoID: null,
                      sourceSubclassification: null,
                      destinySubclassification: null,
                      materialTypeID: +selectedItem?.TipoMaterialID,
                      CentroCustoClassificacao: null,
                    })
                    resetinfoActivity()
                  }}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="sourceGrouping"
                label={formatMessage({ id: 'sourceGrouping.label' })}
                rules={[
                  {
                    required: true,
                    message: formatMessage({
                      id: 'sourceGrouping.validation',
                    }),
                  },
                ]}
              >
                <SelectSourceSubclassification
                  disabled={!origemID}
                  OrigemID={origemID || +record?.FrenteLocalOrigemID}
                  onChange={(id, data) => {
                    const selectedItem = data.find(
                      item => item.AgrupamentoOrigemID === id
                    )
                    setSourceSubclassificationID(
                      selectedItem?.AgrupamentoOrigemID
                    )
                    setCentroCustoClassificacaoID(null)
                    form1.setFieldsValue({
                      CentroCustoClassificacao: null,
                    })
                  }}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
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
                  TipoMaterialID={material || record?.MaterialID}
                  OrigemID={origemID}
                  onChange={(id, data) => {
                    let selectedItem = data.find(
                      item => +item.TipoMaterialID === +id
                    )
                    setMaterial(+selectedItem?.TipoMaterialID || +id)
                    setCentroCustoClassificacaoID(null)
                    form1.setFieldsValue({
                      CentroCustoClassificacao: null,
                      materialTypeID: +selectedItem?.TipoMaterialID || +id, // Atualiza o valor do campo no formulário
                    })
                  }}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={24}>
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
                <SelectDestinyForActivityGrouping
                  //disabled={!material || !origemID}
                  MaterialID={material || +record?.MaterialID}
                  onChange={(id, data) => {
                    let selectedItem = data.find(
                      item => +item.DestinoID === +id
                    )
                    form1.setFieldsValue({
                      DestinoID: +selectedItem?.DestinoID,
                      destinySubclassification: null,
                      CentroCustoClassificacao: null,
                    })
                    resetinfoActivity()
                    setDestinoID(+selectedItem?.DestinoID)
                    setDestinySubclassificationID(null)
                    setCentroCustoClassificacaoID(null)
                  }}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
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
                  DestinoID={destinoID || +record?.FrenteLocalDestinoID}
                  onChange={(id, data) => {
                    const selectedItem = data.find(
                      item => item.AgrupamentoDestinoID === id
                    )
                    form1.setFieldsValue({
                      destinySubclassification:
                        selectedItem?.AgrupamentoDestinoID,
                      CentroCustoClassificacao: null,
                    })
                    setDestinySubclassificationID(
                      selectedItem?.AgrupamentoDestinoID
                    )
                    // setCentroCustoClassificacao(null)
                  }}
                />
              </Form.Item>
            </Col>{' '}
            <Col span={8}>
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
                    form1.setFieldsValue({
                      CentroCustoClassificacao: id,
                    })
                    form2.setFieldsValue({
                      FrenteID: null,
                      Count: 0,
                    })
                  }}
                  disabled={
                    !sourceSubclassificationID ||
                    !destinySubclassificationID ||
                    !destinoID ||
                    !material
                  }
                  SourceSubclassificationID={sourceSubclassificationID}
                  binding={true}
                  DestinySubclassificationID={destinySubclassificationID}
                  MaterialID={material}
                  DestinoID={destinoID}
                  OrigemID={origemID}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={8}>
              {!activityCount && (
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
              {!activityCount && !registerSameDistance && (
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
              {!activityCount && (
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
                    SectorID={record?.SetorID}
                    EquipamentoTipoRastreamentoID={-1}
                  />
                </Form.Item>
              )}
            </Col>
            <Col span={8}>
              <Form.Item name="ButtonSend">
                {!activityCount && (
                  <Button
                    onClick={() => {
                      handleAddActivityOk(
                        setLoading,
                        form1,
                        setControlActivityAdd,
                        registerSameDistance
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
          name="IcontigencyActivityEditorForm"
        >
          <Row>
            <Col span={13}>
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
                  disabled={
                    !record?.FrenteLocalDestinoID &&
                    !record?.FrenteLocalOrigemID &&
                    !origemID &&
                    !destinoID
                  }
                  CentroCustoClassificacaoID={
                    centroCustoClassificacaoID
                      ? centroCustoClassificacaoID
                      : record?.CentroCustoClassificacaoID
                  }
                  OrigemID={origemID ? origemID : record?.FrenteLocalOrigemID}
                  DestinoID={
                    destinoID ? destinoID : record?.FrenteLocalDestinoID
                  }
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

            <Col span={10}>
              <Form.Item
                name="UsuarioID"
                label={formatMessage({ id: 'activity.label.operator' })}
                rules={[{ required: true }]}
              >
                <SelectUserOperator />
              </Form.Item>
            </Col>
          </Row>
          <Row>
            {DMT !== 0 && (
              <Col span={3}>
                <Form.Item style={{ color: '#ffbf00' }}>
                  <strong>{formatMessage({ id: 'activity.info.DMT' })} </strong>
                  <span>{DMT}</span>
                </Form.Item>
              </Col>
            )}

            {dataInicio && (
              <Col span={7}>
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
              <Col span={7}>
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
              <Col span={7}>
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
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item
                name="Mass"
                label={formatMessage({ id: 'activity.label.mass' })}
                rules={[{ required: true }]}
              >
                <Input type="number" />
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item
                name="FullDMT"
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
            </Col>
            <Col span={8}>
              <Form.Item
                name="EmptyDMT"
                label={formatMessage({ id: 'activity.label.emptyDistance' })}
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
                    id: 'activity.label.emptyDistance',
                  })}
                  RegisterZeroDistance={registerZeroDistance}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row>
            <Col span={24}>
              <Form.Item
                name="JustificativaID"
                label={formatMessage({
                  id: 'cycle.justifications.label.validation',
                })}
                rules={[{ required: true }]}
              >
                <SelectJustifyCycle />
              </Form.Item>
            </Col>
          </Row>
          <Row>
            <Col span={24}>
              <Form.Item
                name="Observacao"
                label={formatMessage({ id: 'app.settings.Note' })}
                rules={[{ required: false }]}
              >
                <TextArea
                  maxLength={255}
                  minLength={1}
                  placeholder={formatMessage({
                    id: 'app.settings.placeholder.Note',
                  })}
                />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name="EquipamentoCargaID"></Form.Item>
        </Form>
      </Modal>
    </>
  )
}
//export default memo(ModalEditActivity)
export default ModalEditActivity

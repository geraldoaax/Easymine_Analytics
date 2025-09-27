/* eslint-disable react/react-in-jsx-scope */
// #region import do react, antd, dva e umi
// #endregion
// #region import dos componentes locais
import SelectEquipmentTag from '@/components/Equipments/SelectEquipamentTag'
import SelectEquipmentsClassification from '@/components/Equipments/SelectEquipmentsClassification'
import SelectEquipmentsModel from '@/components/Equipments/SelectEquipmentsModel'
import SelectEquipmentsTracking from '@/components/Equipments/SelectEquipmentsTracking'
import SelectEquipmentsType from '@/components/Equipments/SelectEquipmentsType'
import SelectAreaSecurity from '@/components/Security/SelectAreaSecurity'
import SelectShift from '@/components/Users/SelectShift'
// #endregion
// #region import dos componentes
import SelectUserSectors from '@/components/Users/SelectUserSectors'
// #region import do ContextApi
import { ReportContext } from '@/pages/Operation/reports/speedAnomaly/components/contexts/ReportContext'
// #endregion
// #region icons
import { CheckOutlined, DeleteOutlined } from '@ant-design/icons'
import {
  Button,
  Collapse,
  DatePicker,
  Form,
  Row,
  Space,
  Typography,
} from 'antd'
import moment from 'moment'
import { getTodayFinalDate, getTodayInitialDate } from '@/utils/Dates'
import { memo, useContext, useEffect } from 'react'
import { formatMessage } from 'umi'
// #endregion
import styles from './index.less'

// #endregion

// #region  component
const { Panel } = Collapse

function Filter() {
  // #region  Form
  const [form] = Form.useForm()
  const { validateFields, setFieldsValue } = form
  // #endregion

  // #region  ContextApi
  const appcontext = useContext(ReportContext)
  // #endregion

  // #region  configs
  const intialDate = getTodayInitialDate()
  const finalDate = getTodayFinalDate()
  // #endregion

  // #region functions
  const onReset = () => {
    setFieldsValue({
      startDate: intialDate,
      endDate: finalDate,
      UsuarioSetorID: appcontext.sectorId,
      EquipmentClassification: 'TODOS',
      equipmenTypeTrackId: 'TODOS',
      EquipmentId: 'TODOS',
      EquipmentModel: 'TODOS',
      EquipmentType: 'TODOS',
      Equipment: 'TODOS',
      Shift: 'TODOS',
    })
    appcontext.setDataProcess(0)
    appcontext.setProgressPercent(0)
    appcontext.resetConst()
    appcontext.setDateStart(intialDate)
    appcontext.setDateEnd(finalDate)
    appcontext.setExecuteGet(false)
    appcontext.setLoading(false)
    appcontext.setEquipmentClassificationId(-1)
    appcontext.setEquipmenTypeTrackId(-1)
    appcontext.setEquipmentModelId(-1)
    appcontext.setEquipmentId(-1)
    appcontext.setEquipmentTypeId(-1)
    appcontext.setshiftID(-1)
    appcontext.setSectorId(null)
    appcontext.setData([])
  }

  async function onClose() {
    appcontext.SetVisibleFilters(false)
  }

  async function onSubmit() {
    await validateFields()
      .then(values => {
        console.log(values)

        if (values.startDate) {
          appcontext.setDateStart(values.startDate)
        }
        if (values.endDate) {
          appcontext.setDateEnd(values.endDate)
        }
        if (values.UsuarioSetorID) {
          appcontext.setSectorId(values.UsuarioSetorID)
        }
        if (values.Equipment) {
          appcontext.equipmentId(values.Equipment)
        }
        if (values.EquipmentTracker) {
          appcontext.equipmenTypeTrackId(values.EquipmentTracker)
        }
        if (values.Area) {
          appcontext.areaSecurityId(values.Area)
        }
        if (values.Shift) {
          appcontext.shiftID(values.Shift)
        }
        if (values.EquipmentClassification) {
          appcontext.equipmentClassificationId(values.EquipmentClassification)
        }
        if (values.EquipmentModel) {
          appcontext.equipmentModelId(values.EquipmentModel)
        }
        if (values.EquipmentType) {
          appcontext.equipmentTypeId(values.EquipmentType)
        }
      })
      .catch(errorInfo => {})
    // appcontext.setLoading(true)
    await appcontext.UpdateExecuteGet(true)
    await onClose()
  }
  // #endregion

  // #region effects

  useEffect(() => {
    if (appcontext.visibleFilters === true) {
      setFieldsValue({
        UsuarioSetorID: appcontext.sectorId,
        startDate: intialDate,
        endDate: finalDate,
        Equipment: appcontext.equipmentId,
        Area: appcontext.areaSecurityId,
        EquipmentTracker: appcontext.equipmenTypeTrackId,
        Shift: appcontext.shiftID,
        EquipmentClassification: appcontext.equipmentClassificationId,
        EquipmentModel: appcontext.equipmentModelId,
        EquipmentType: appcontext.equipmentTypeId,
        EquipmentType: appcontext.equipmentTypeId,
      })
    }
  }, [appcontext.visibleFilters === true])

  // #endregion

  return (
    <Collapse ghost={['true']} defaultActiveKey={['Filters']}>
      <Panel
        header={
          <Typography style={{ fontSize: 14, color: '#909090' }}>
            {formatMessage({ id: 'collapse.filter' })}
          </Typography>
        }
        key="Filters"
      >
        <Row gutter={20}>
          <Form
            layout="inline"
            form={form}
            name="Filter"
            wrapperCol={{ xl: 32 }}
            style={{ width: '100%' }}
          >
            <Row>
              <Row>
                <Form.Item
                  className={styles.Margin}
                  name="startDate"
                  label={formatMessage({ id: 'date.start' })}
                  rules={[
                    {
                      required: true,
                      message: formatMessage({
                        id: 'date.start.placeholder',
                      }),
                    },
                  ]}
                >
                  <DatePicker
                    format="DD/MM/YYYY HH:mm:ss"
                    showNow={false}
                    showTime
                    onOk={date => appcontext.setDateStart(date)}
                    onClick={date => appcontext.setDateStart(date)}
                    placeholder={formatMessage({ id: 'date.title' })}
                  />
                </Form.Item>
                <Form.Item
                  className={styles.Margin}
                  name="endDate"
                  label={formatMessage({ id: 'date.end' })}
                  rules={[
                    {
                      required: true,
                      message: formatMessage({ id: 'date.end.placeholder' }),
                    },
                  ]}
                >
                  <DatePicker
                    format="DD/MM/YYYY HH:mm:ss"
                    showNow={false}
                    showTime
                    onOk={date => appcontext.setDateEnd(date)}
                    onClick={date => appcontext.setDateEnd(date)}
                    placeholder={formatMessage({ id: 'date.title' })}
                  />
                </Form.Item>
              </Row>
              <Row>
                <Form.Item
                  className={styles.Margin}
                  name="UsuarioSetorID"
                  label={formatMessage({ id: 'sector.title' })}
                  rules={[{ required: true }]}
                  disabled
                >
                  <SelectUserSectors
                    //onChange={value => appcontext.setSectorId(value)}
                    onChange={value => appcontext.setSectorId(value)}
                    autoSelect
                    // report
                    //disabled
                    //dataSetorID={appcontext.dataFull}
                  />
                </Form.Item>
                <Form.Item
                  className={styles.tracking}
                  name="EquipmentTracker"
                  label={formatMessage({ id: 'equipment.form.tracking' })}
                  rules={[{ required: true }]}
                >
                  <SelectEquipmentsTracking
                    onChange={value => appcontext.setEquipmenTypeTrackId(value)}
                    report
                    dataEquipmentTracker={appcontext.dataFull}
                  />
                </Form.Item>
                <Form.Item
                  className={styles.Margin}
                  name="Shift"
                  label={formatMessage({ id: 'turn.title' })}
                  rules={[{ required: true }]}
                >
                  <SelectShift
                    onChange={value => appcontext.setshiftID(value)}
                    initialDate={appcontext.startDate}
                    finalDate={appcontext.endDate}
                    report
                    dataShift={appcontext.dataFull}
                  />
                </Form.Item>
              </Row>
              <Row>
                <Form.Item
                  className={styles.Margin}
                  name="Area"
                  label={formatMessage({ id: 'securityArea.title' })}
                  rules={[{ required: true }]}
                >
                  <SelectAreaSecurity
                    onChange={value => appcontext.setAreaSecurityId(value)}
                    SetorID={appcontext.sectorId}
                    report
                    dataArea={appcontext.dataFull}
                  />
                </Form.Item>
                <Form.Item
                  className={styles.Margin}
                  name="Equipment"
                  label={formatMessage({ id: 'equipment.title.Tag' })}
                  rules={[{ required: true }]}
                >
                  <SelectEquipmentTag
                    onChange={value => appcontext.setEquipmentId(value)}
                    SetorID={appcontext.sectorId}
                    EquipmentoTipoRastreamentoID={
                      appcontext.equipmenTypeTrackId
                    }
                    report
                    dataEquipment={appcontext.dataFull}
                  />
                </Form.Item>
                <Form.Item
                  className={styles.Margin}
                  name="EquipmentModel"
                  label={formatMessage({
                    id: 'equipment.title.equipmentsModel',
                  })}
                  rules={[{ required: true }]}
                >
                  <SelectEquipmentsModel
                    onChange={value => appcontext.setEquipmentModelId(value)}
                    report
                    dataEquipmentModel={appcontext.dataFull}
                    SetorID={appcontext.sectorId}
                    EquipmentoTipoRastreamentoID={
                      appcontext.equipmenTypeTrackId
                    }
                  />
                </Form.Item>
                <Form.Item
                  className={styles.Margin}
                  name="EquipmentType"
                  label={formatMessage({
                    id: 'equipment.title.equipmentsType',
                  })}
                  rules={[{ required: true }]}
                >
                  <SelectEquipmentsType
                    onChange={value => {
                      appcontext.setEquipmentTypeId(value)
                    }}
                    report
                    dataEquipmentType={appcontext.dataFull}
                    SetorID={appcontext.sectorId}
                    EquipmentoTipoRastreamentoID={
                      appcontext.equipmenTypeTrackId
                    }
                  />
                </Form.Item>
                <Form.Item
                  className={styles.Margin}
                  name="EquipmentClassification"
                  label={formatMessage({
                    id: 'equipment.title.equipmentsClassification',
                  })}
                  rules={[{ required: true }]}
                  hidden
                >
                  <SelectEquipmentsClassification
                    onChange={value =>
                      appcontext.setEquipmentClassificationId(value)
                    }
                    report
                    dataEquipmentClassification={appcontext.dataFull}
                    SetorID={appcontext.sectorId}
                    EquipmentoTipoRastreamentoID={
                      appcontext.equipmenTypeTrackId
                    }
                  />
                </Form.Item>
              </Row>
            </Row>
            <Row>
              <Form.Item className={styles.Margin}>
                <Space className={styles.Space}>
                  <Button
                    onClick={onSubmit}
                    disabled={appcontext.loading}
                    icon={<CheckOutlined />}
                  >
                    {formatMessage({ id: 'button.Search' })}
                  </Button>
                  <Button onClick={onReset} icon={<DeleteOutlined />}>
                    {formatMessage({ id: 'button.Reset' })}
                  </Button>
                </Space>
              </Form.Item>
            </Row>
          </Form>
        </Row>
      </Panel>
    </Collapse>
  )
}
// #endregion

// #region export component
export default memo(Filter)
// #endregion

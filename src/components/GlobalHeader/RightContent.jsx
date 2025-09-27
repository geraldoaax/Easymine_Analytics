/* eslint-disable consistent-return */
/* eslint-disable default-case */
/* eslint-disable func-names */
/* eslint-disable no-nested-ternary */
/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable import/no-extraneous-dependencies */
// #region import do react, antd, dva e umi
import { useState, useEffect, useRef } from 'react'
import { Badge, Tooltip, Drawer, Spin, Space } from 'antd'
import { formatMessage } from 'umi'
import { FullScreen } from '@alitajs/antd-plus'
import { useSelector, useDispatch } from 'dva'
import _ from 'lodash'

// #endregion

// #region import do Provider
import OccurrenceProvider from '@/components/Timeline/components/TimelineOccurrence/contexts/OccurrenceContext'
import OperationProvider from '@/components/Timeline/components/TimelineOperation/contexts/OperationContext'
// #endregion

// #region import dos icons
import {
  ThunderboltOutlined,
  FieldTimeOutlined,
  CommentOutlined,
  FullscreenOutlined,
  FullscreenExitOutlined,
  SoundFilled,
  ClusterOutlined,
  ToolOutlined,
  CheckOutlined,
  UngroupOutlined,
  ApiOutlined,
  EnvironmentOutlined,
  DownloadOutlined,
  ControlOutlined,
  PartitionOutlined,
} from '@ant-design/icons'
// #endregion

// #region import dos componentes
import EquipmentList from '@/components/Equipments/EquipmentList'
import ListMessagesByEquipment from '@/components/Message/ListMessagesByEquipment'
import TimelineOccurrence from '@/components/Timeline/components/TimelineOccurrence'
import TimelineOperation from '@/components/Timeline/components/TimelineOperation'

import ModalAddOccurrenceForm from '@/components/Timeline/components/TimelineOccurrence/components/ModalAddOccurrenceForm'
import ModalUpdateOccurrence from '@/components/Timeline/components/TimelineOccurrence/components/ModalUpdateOccurrence'
import ModalAddOperation from '@/components/Timeline/components/TimelineOperation/components/ModalAddOperation'
import ModalUpdateOperation from '@/components/Timeline/components/TimelineOperation/components/ModalUpdateOperation'
// #endregion

// #region import do styles
import styles from './index.less'
// #endregion

// #region import dos componentes locais
import Avatar from './AvatarDropdown'
import SocketView from './SocketView'
import WeightingManagerPingStatus from './WeightingManagerPingStatus'
import SelectLang from '../SelectLang'
import { getCookies, clearCookiesTokens } from '@/utils/cookies'
// #endregion

// #region api
import { list, verifyToken, getParameter } from './services/api'
import { refreshToken } from '@/services/user'
import ShortcutButton from './ShortcutButton'
import AlertPrevisionMaintenanceDrawer from '@/components/Maintenances/AlertPrevisionMaintenanceDrawer'
import ShortcutButtonAlert from '@/components/Maintenances/AlertPrevisionMaintenanceDrawer/components/ShortcutButtonAlert'
import { ReportExportAlert } from './ReportExportAlert'
import AlertInfractionDrawer from '../Operations/AlertInfractionDrawer'
import ShortcutButtonInfractionAlert from '../Operations/AlertInfractionDrawer/components/ShortcutButtonInfractionAlert'
import AlertOperationChangedBySelectMaterialDrawer from '../Operations/AlertOperationChangedBySelectMaterialDrawer'
import ShortcutButtonChangedBySelectMaterial from '../Operations/AlertOperationChangedBySelectMaterialDrawer/components/ShortcutButtonChangedBySelectMaterial'
import ShortcutButtonLoadingTippingOutFence from '../Operations/AlertLoadingTippingOutFenceDrawer/components/ShortcutButtonLoadingTippingOutFence'
import AlertLoadingTippingOutFenceDrawer from '../Operations/AlertLoadingTippingOutFenceDrawer'
import AlertOperatorOmissionDrawer from '../Operations/AlertOperatorOmissionDrawer'
import ShortcutButtonOmission from '../Operations/AlertOperatorOmissionDrawer/components/ShortcutButtonOmission'
import { useMaintenanceAlert } from './MaintenanceAlert/maintenanceAlert';

// #endregion

let previusCount = null
let monitorTimerID = 0

const ReportExportPermissions = [-315, -312, -309, -307, -305, -304, -303, -302, -301, -300, -288, -285, -283, -281, -280, -278, -271, -270, -144, -142, -129, -100, -69, -68, -46, -172, -173, -174]


// #region component
function GlobalHeaderRight() {

  useMaintenanceAlert();
  // #region Dispatch
  const dispatch = useDispatch()
  // #endregion

  const dataEquipamentMessages = useSelector(
    state => state.equipment.dataEquipamentMessages
  )
  // #region  const
  const ENABLE_SOUND = 'ENABLE_SOUND'
  const { theme, layout } = useSelector(state => state.settings)
  const [count, setCount] = useState(0)
  const currentUser = useSelector(state => state.user.currentUser)
  const equipmentID = useSelector(
    state => state.equipment.selectEquipamentMessages
  )
  const drawerEquipmentListVisible = useSelector(
    state => state.equipment.drawerEquipmentListVisible
  )
  const drawerEquipmentListChilderVisible = useSelector(
    state => state.equipment.drawerEquipmentListChilderVisible
  )
  const loading = useSelector(state => state.equipment.loading)
  const [isFull, setIsFull] = useState(false)
  const [drawerType, setDrawerType] = useState(null)
  const [soundEnable, setSoundEnable] = useState(false)
  const [alertPrevisionOpened, setAlertPrevisionOpened] = useState(false)
  const [alertInfractionOpened, setAlertInfractionOpened] = useState(false)
  const [alertOperationChangedBySelectMaterialOpened, setAlertOperationChangedBySelectMaterialOpened] = useState(false)
  const [alertPrevisionCount, setAlertPrevisionCount] = useState(0)
  const [alertInfractionCount, setAlertInfractionCount] = useState(0)
  const [alertOperationChangedBySelectMaterialCount, setAlertOperationChangedBySelectMaterialCount] = useState(0)
  const [alertLoadingTippingOutFenceOpened, setAlertLoadingTippingOutFenceOpened] = useState(false)
  const [alertLoadingTippingOutFenceCount, setAlertLoadingTippingOutFenceCount] = useState(0)
  const [alertOmissionOpened, setAlertOmissionOpened] = useState(false)
  const [alertOmissionCount, setAlertOmissionCount] = useState(0)


  const [version, setVersion] = useState(null)



  let className = styles.right

  const handleAlertPrevisionClose = () => {
    setAlertPrevisionOpened(false)
  }

  const handleAlertPrevisionOpen = () => {
    setAlertPrevisionOpened(true)
  }

  const handleAlertPrevisionCount = count => {
    setAlertPrevisionCount(count)
  }

  const handleAlertInfractionClose = () => {
    setAlertInfractionOpened(false)
  }

  const handleAlertInfractionOpen = () => {
    setAlertInfractionOpened(true)
  }

  const handleAlertInfractionCount = count => {
    setAlertInfractionCount(count)
  }

  const handleAlertOperationChangedBySelectMaterialClose = () => {
    setAlertOperationChangedBySelectMaterialOpened(false)
  }

  const handleAlertOperationChangedBySelectMaterialOpen = () => {
    setAlertOperationChangedBySelectMaterialOpened(true)
  }

  const handleAlertOmissionCount = count => {
    setAlertOmissionCount(count)
  }

  const handleAlertOmissionClose = () => {
    setAlertOmissionOpened(false)
  }

  const handleAlertOmissionOpen = () => {
    setAlertOmissionOpened(true)
  }

  const handleAlertOperationChangedBySelectMaterialCount = count => {
    setAlertOperationChangedBySelectMaterialCount(count)
  }

  const handleAlertLoadingTippingOutFenceClose = () => {
    setAlertLoadingTippingOutFenceOpened(false)
  }

  const handleAlertLoadingTippingOutFenceOpen = () => {
    setAlertLoadingTippingOutFenceOpened(true)
  }

  const handleAlertLoadingTippingOutFenceCount = count => {
    setAlertLoadingTippingOutFenceCount(count)
  }

  const handleScreen = () => {
    setIsFull(!isFull)
  }

  const IconScreen = () => (
    <>
      {isFull ? (
        <FullscreenOutlined
          style={{ paddingLeft: 10 }}
          onClick={handleScreen}
        />
      ) : (
        <>
          <FullscreenExitOutlined
            style={{ paddingLeft: 10 }}
            onClick={handleScreen}
          />
        </>
      )}
    </>
  )

  // #endregion
  if (theme === 'dark' && layout === 'topmenu') {
    className = `${styles.right}  ${styles.dark}`
  }

  // #region  functions
  async function openDrawerEquipments(Type) {
    if (drawerEquipmentListVisible === false) {
      dispatch({
        type: 'equipment/openDrawerEquipmentList',
      })
      dispatch({
        type: 'equipment/getDataEquipmentList',
      })
      setDrawerType(Type)
    }
  }

  async function closeDrawerEquipments() {
    setDrawerType(null)
    dispatch({
      type: 'equipment/closeDrawerEquipmentList',
    })
  }

  async function closeDrawerChilder() {
    dispatch({
      type: 'equipment/closeDrawerEquipmentListChilder',
    })
  }

  async function loadData() {
    const result = await list()
    const value = _.get(_.first(result), 'Count')
    setCount(value)
  }

  async function refreshMytoken() {
    let response = await verifyToken()
    if (response !== true) {
      const refresh = getCookies('refreshToken')
      const token = getCookies('token')
      if (refresh && token) {
        const params = { refreshToken: `${refresh}` }
        refreshToken(params)
      } else {
        clearCookiesTokens()
      }
    }
  }
  // #endregion

  // #region useEffect
  useEffect(() => {
    loadData()
    setSoundEnable(IsSoundEnabled())
  }, [currentUser])

  useEffect(() => {
    clearTimeout(monitorTimerID)
    monitorTimerID = setInterval(() => {
      refreshMytoken()
      loadData()
    }, 30000)

    return () => {
      clearInterval(monitorTimerID)
    }
  }, [])

  useEffect(() => {
    CheckNewMessage()
    return () => {
      previusCount = null
    }
  }, [count])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getParameter({ ParametroID: 13 })
        setVersion(response)
      } catch (error) {
        // Trate o erro de acordo com suas necessidades
        console.error(error)
      }
    }

    fetchData()
  }, [])

  function IsSoundEnabled(defaultValue = false) {
    const enable = localStorage.getItem(ENABLE_SOUND)

    if (typeof enable !== 'string') {
      return defaultValue
    }

    return enable === '1'
  }

  function ToggleSoundEnable() {
    const enable = !IsSoundEnabled()
    localStorage.setItem(ENABLE_SOUND, enable ? '1' : '0')
    setSoundEnable(IsSoundEnabled())
  }

  function CheckNewMessage() {
    if (!soundEnable) return

    if (!isNaN(previusCount) && !isNaN(count)) {
      if (previusCount < count) {
        previusCount = count
        //playNewMessage()
      } else previusCount = count
    }
  }

  /**
   * 
   * @param {number} functionallyID 
   * @returns {boolean}
   */
  function getPermission(functionallyID) {
    const functionality = localStorage.getItem('FUNCTIONALITY')
    if (!functionality) {
      return false // Se FUNCTIONALITY não existe no storage, retorna false
    }
    const functionalityArray = functionality.split(',').map(Number)
    return functionalityArray.includes(functionallyID)
  }

  /**
   * 
   * @param {number[]} functionallyIDs 
   * @returns {boolean}
   */
  function getPermissions(functionallyIDs) {
    if (!Array.isArray(functionallyIDs)) return false

    return functionallyIDs.some(functionallyID => getPermission(functionallyID))
  }


  function downloadUrl(url) {
    const link = document.createElement('a')
    link.href = url
    link.style.display = 'none' // Oculta o link no documento
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <>
      <OccurrenceProvider>
        <OperationProvider>
          <Space>
            <div className={className}>
              <Drawer
                title="Equipamentos"
                width={380}
                destroyOnClose
                onClose={closeDrawerEquipments}
                open={drawerEquipmentListVisible}
              >
                {loading ? (
                  <Spin />
                ) : (
                  <>
                    <EquipmentList drawerType={drawerType} />
                  </>
                )}

                <Drawer
                  title={
                    drawerType === 'Message'
                      ? formatMessage({ id: 'message.drawer.messages.title' })
                      : drawerType === 'Occurrence'
                        ? formatMessage({ id: 'occurrence.drawer.timeline' })
                        : formatMessage({ id: 'operation.drawer.timeline' })
                  }
                  width={420}
                  destroyOnClose
                  onClose={closeDrawerChilder}
                  open={drawerEquipmentListChilderVisible}
                >
                  {(function () {
                    switch (drawerType) {
                      case 'Message':
                        return <ListMessagesByEquipment idEquip={equipmentID} />
                      case 'Occurrence':
                        return <TimelineOccurrence idEquip={equipmentID} />

                      case 'Operation':
                        return <TimelineOperation idEquip={equipmentID} />
                    }
                  })()}
                </Drawer>
              </Drawer>
              <AlertPrevisionMaintenanceDrawer
                open={alertPrevisionOpened}
                onClose={handleAlertPrevisionClose}
                onChangeCount={handleAlertPrevisionCount}
              />

              <AlertLoadingTippingOutFenceDrawer
                open={alertLoadingTippingOutFenceOpened}
                onClose={handleAlertLoadingTippingOutFenceClose}
                onChangeCount={handleAlertLoadingTippingOutFenceCount}
              />

              <AlertInfractionDrawer
                open={alertInfractionOpened}
                onClose={handleAlertInfractionClose}
                onChangeCount={handleAlertInfractionCount}
              />

              <AlertOperationChangedBySelectMaterialDrawer
                open={alertOperationChangedBySelectMaterialOpened}
                onClose={handleAlertOperationChangedBySelectMaterialClose}
                onChangeCount={handleAlertOperationChangedBySelectMaterialCount}
              />

              <AlertOperatorOmissionDrawer
                open={alertOmissionOpened}
                onClose={handleAlertOmissionClose}
                onChangeCount={handleAlertOmissionCount}
              />

              <FullScreen
                enabled={isFull}
                target={document.documentElement}
                style={{ fontSize: '16px' }}
              >
                {getPermission(-330) && (
                  <ShortcutButton
                    titleId="menu.Basic.operation.controls.industrialFlow"
                    path="/dashboard/basic/operation/controls/IndustrialFlow"
                    Icon={
                      <PartitionOutlined className={styles.icon} />
                    }
                  />
                )}
                {(getPermissions(ReportExportPermissions)) && <ReportExportAlert />}

                {getPermission(-170) && (
                  <ShortcutButton
                    titleId="menu.Basic.operation.controls.geoprocess"
                    path="/dashboard/basic/operation/controls/GeoProcessV2"
                    Icon={<EnvironmentOutlined className={styles.icon} />}
                  />
                )}
                {getPermission(-169) && (
                  <ShortcutButton
                    titleId="menu.Basic.operation.controls.flow"
                    path="/dashboard/basic/operation/controls/Flow"
                    Icon={<ClusterOutlined className={styles.icon} />}
                  />
                )}
                {getPermission(-276) && (
                  <ShortcutButton
                    titleId="menu.Basic.operation.controls.machineSatus"
                    path="/dashboard/basic/operation/controls/EquipmentStatus"
                    Icon={<ControlOutlined className={styles.icon} />}
                  />
                )}
                {getPermission(-219) && (
                  <ShortcutButton
                    titleId="menu.Optional.maintenance.controls.monitoring"
                    path="/dashboard/optional/maintenance/controls/maintenance-monitoring"
                    Icon={<ToolOutlined className={styles.icon} />}
                  />
                )}
                {getPermission(-220) && (
                  <ShortcutButton
                    titleId="menu.Optional.maintenance.controls.checklistLeave"
                    path="/dashboard/optional/maintenance/controls/checklist-leave"
                    Icon={<CheckOutlined className={styles.icon} />}
                  />
                )}
                {getPermission(-199) && (
                  <ShortcutButton
                    titleId="menu.Basic.Production.controls.Appointments"
                    path="/dashboard/basic/Production/controls/Appointments"
                    Icon={<UngroupOutlined className={styles.icon} />}
                  />
                )}
                {getPermission(-221) && (
                  <ShortcutButtonAlert
                    className={styles.icon}
                    onClick={handleAlertPrevisionOpen}
                    count={alertPrevisionCount}
                  />
                )}

                {/* {getPermission(-221) && ( */}
                <ShortcutButtonInfractionAlert
                  className={styles.icon}
                  onClick={handleAlertInfractionOpen}
                  count={alertInfractionCount}
                />

                <ShortcutButtonOmission
                  className={styles.icon}
                  onClick={handleAlertOmissionOpen}
                  count={alertOmissionCount}
                />



                {/* )} */}

                {/* {getPermission(-221) && ( */}
                <ShortcutButtonChangedBySelectMaterial
                  className={styles.icon}
                  onClick={handleAlertOperationChangedBySelectMaterialOpen}
                  count={alertOperationChangedBySelectMaterialCount}
                />
                {/* )} */}

                {/* {getPermission(-221) && ( */}
                <ShortcutButtonLoadingTippingOutFence
                  className={styles.icon}
                  onClick={handleAlertLoadingTippingOutFenceOpen}
                  count={alertLoadingTippingOutFenceCount}
                />
                {/* )} */}

                <Tooltip
                  title={formatMessage({ id: 'message.drawer.messages.title' })}
                  onClick={() => {
                    openDrawerEquipments('Message')
                  }}
                >
                  <Badge
                    size="small"
                    count={count}
                    overflowCount={99}
                    onClick={() => openDrawerEquipments('Message')}
                  >
                    <CommentOutlined className={styles.icon} />
                  </Badge>
                </Tooltip>
                <Tooltip
                  title={`${formatMessage({
                    id: 'header.config.soundAlert',
                  })} : ${soundEnable
                    ? formatMessage({
                      id: 'expressions.active',
                    })
                    : formatMessage({
                      id: 'expressions.inactive',
                    })
                    }`}
                >
                  <Badge size="small" onClick={() => ToggleSoundEnable()}>
                    <SoundFilled
                      style={{
                        cursor: 'pointer',
                        paddingLeft: 10,
                        fontSize: '18px',
                        color: soundEnable ? '#00a854' : '#B2B2B2',
                      }}
                    />
                  </Badge>
                </Tooltip>
                {getPermission(-232) && (
                  <Tooltip
                    title={formatMessage({
                      id: 'header.config.timelineOccurrences',
                    })}
                  >
                    <ThunderboltOutlined
                      onClick={() => {
                        openDrawerEquipments('Occurrence')
                      }}
                      style={{
                        paddingLeft: 10,
                        fontSize: '18px',
                      }}
                    />
                  </Tooltip>
                )}
                {getPermission(-233) && (
                  <Tooltip
                    title={formatMessage({
                      id: 'header.config.timelineOperations',
                    })}
                  >
                    <FieldTimeOutlined
                      onClick={() => {
                        openDrawerEquipments('Operation')
                      }}
                      style={{
                        paddingLeft: 10,
                        fontSize: '18px',
                      }}
                    />
                  </Tooltip>
                )}

                <IconScreen style={{ fontSize: '16px' }} />
                <Tooltip
                  title={formatMessage({
                    id: 'header.config.reset-cookies',
                  })}
                  onClick={() => {
                    clearCookiesTokens()
                  }}
                >
                  <ApiOutlined className={styles.icon} />
                </Tooltip>

                <Tooltip
                  title={formatMessage({
                    id: 'header.config.download-latest-version-gerencial',
                  })}
                  onClick={() => {
                    const url = `http://easymine:suporteINS2018@easymine.eastus.cloudapp.azure.com/install/Easymine/Gerencial/${version}/Easyminepkg${version}.exe`
                    downloadUrl(url)
                  }}
                >
                  <DownloadOutlined className={styles.icon} />
                </Tooltip>
                <Avatar menu />
                <SelectLang style={{ fontSize: '16px' }} />
              </FullScreen>
            </div>
            <WeightingManagerPingStatus />
            <SocketView />
          </Space>
          <ModalAddOccurrenceForm />
          <ModalUpdateOccurrence />
          <ModalAddOperation />
          <ModalUpdateOperation />
        </OperationProvider>
      </OccurrenceProvider>
    </>
  )
}
// #endregion

// #region export component
export default GlobalHeaderRight
// #endregion

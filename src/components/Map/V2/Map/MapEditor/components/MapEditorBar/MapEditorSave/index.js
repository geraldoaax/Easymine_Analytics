import { CheckCircleOutlined } from '@ant-design/icons'
import { notification } from 'antd'
import { formatMessage } from 'umi'
import { useMapEditor } from '../../../context'
import { MapEditorButton } from '../MapEditorButton'
import style from './index.less'
import { ViewMode } from '@nebula.gl/edit-modes'

const openNotificationWithIcon = (Brand, returnMessage, returnDescription) => {
  notification[Brand]({
    message: returnMessage,
    description: returnDescription,
  })
}

export const MapEditorSave = () => {
  const { setMode, isEditMode, isModifyMode } = useMapEditor()

  return (
    <MapEditorButton
      titleId="geomfeatures.button.save"
      disabled={!isEditMode && !isModifyMode}
      onClick={() => {
        setMode(new ViewMode())

        // if (!intersection) {
        //   if (selectedUpdateFeature) {
        //     setUpdateFeatures(true)
        //     openNotificationWithIcon(
        //       'success',
        //       formatMessage({ id: 'geomfeatures.update.success' })
        //     )
        //   } else {
        //     openNotificationWithIcon(
        //       'warning',
        //       formatMessage({ id: 'securityArea.add.error.withoutPolygon' })
        //     )
        //   }
        // } else {
        //   openNotificationWithIcon(
        //     'warning',
        //     formatMessage({ id: 'securityArea.add.errorIntersection' })
        //   )
        // }
      }}
      Icon={<CheckCircleOutlined className={style.icon} />}
    />
  )
}

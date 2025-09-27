import { EditOutlined } from '@ant-design/icons'
import { useMapEditor } from '../../../context'
import { MapEditorButton } from '../MapEditorButton'
import style from './index.less'
import { DrawPolygonMode, EditingMode } from 'react-map-gl-draw'
import { ModifyMode, ViewMode } from '@nebula.gl/edit-modes'

export const MapEditorDraw = () => {
  const {
    mapEditorRef,
    setMode,
    isDrawMode,
    isEditMode,
    isModifyMode,
  } = useMapEditor()

  const features = mapEditorRef.current?.getFeatures()

  if (!features) return null

  // console.log({ features })

  return (
    <MapEditorButton
      titleId={'geomfeatures.button.draw'}
      disabled={isDrawMode || isEditMode || isModifyMode}
      onClick={() => {
        setMode(
          features.length === 0 ? new DrawPolygonMode() : new EditingMode()
        )
      }}
      Icon={<EditOutlined className={style.icon} />}
    />
  )
}

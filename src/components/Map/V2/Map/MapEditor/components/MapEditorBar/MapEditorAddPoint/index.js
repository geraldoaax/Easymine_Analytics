import { PlusCircleOutlined } from '@ant-design/icons'
import { useMapEditor } from '../../../context'
import { MapEditorButton } from '../MapEditorButton'
import { EditingMode } from 'react-map-gl-draw'
import style from './index.less'

export const MapEditorAddPoint = () => {
  const { setMode, isEditMode, mapEditorRef } = useMapEditor()

  const features = mapEditorRef.current?.getFeatures()

  return (
    <MapEditorButton
      titleId={'geomfeatures.button.addPoint'}
      disabled={isEditMode || !features || features.length === 0}
      onClick={() => {
        setMode(new EditingMode())
      }}
      Icon={<PlusCircleOutlined className={style.icon} />}
    />
  )
}

import { MinusCircleOutlined } from '@ant-design/icons'
import { useMapEditor } from '../../../context'
import { MapEditorButton } from '../MapEditorButton'
import { ModifyMode } from '@nebula.gl/edit-modes'
import style from './index.less'

export const MapEditorRemovePoint = () => {
  const { setMode, isModifyMode, mapEditorRef } = useMapEditor()
  const features = mapEditorRef.current?.getFeatures()

  return (
    <MapEditorButton
      titleId="geomfeatures.button.removePoint"
      disabled={isModifyMode || !features || features.length === 0}
      onClick={() => {
        setMode(new ModifyMode())
      }}
      Icon={<MinusCircleOutlined className={style.icon} />}
    />
  )
}

import { EnvironmentOutlined } from '@ant-design/icons'
import { useMapEditor } from '../../../context'
import { MapEditorButton } from '../MapEditorButton'
import { useViewMap } from '../../../../MapContext'
import style from './index.less'

export const MapEditorFocus = () => {
  const { focusOnPosition } = useViewMap()
  const { mapEditorRef } = useMapEditor()
  const features = mapEditorRef.current?.getFeatures()

  return (
    <MapEditorButton
      titleId="geomfeatures.button.focus"
      disabled={!features || features.length === 0}
      onClick={() => {
        const [longitude, latitude] = _.get(
          features,
          '[0].geometry.coordinates[0][0]',
          []
        )

        if (!latitude || !longitude) return

        focusOnPosition({
          latitude,
          longitude,
          zoom: 14,
        })
      }}
      Icon={<EnvironmentOutlined className={style.icon} />}
    />
  )
}

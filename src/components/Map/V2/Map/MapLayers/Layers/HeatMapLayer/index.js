import { useEffect, useState } from 'react'
import { Layer, Source } from 'react-map-gl'
import { getGeojsonHeatmapGeoRef } from '../../service/api'
import { useViewMap } from '../../../MapContext'
import { openNotificationWithIcon } from '@/utils/notifications'

export const HeatMapLayer = ({
  geojson,
  property,
  scale = [],
  visible = true,
  opacity = 0.5,
}) => {
  const [layerBeforeId, setLayerBeforeId] = useState()
  const { hasLayer, mapStyle, focusOnPosition } = useViewMap()

  useEffect(() => {
    setLayerBeforeId(hasLayer('line-animation') ? 'line-animation' : undefined)
    // focusOnPosition({
    //   latitude: -18.14068,
    //   longitude: -47.81797,
    // })
  }, [mapStyle, geojson])

  if (!visible || !geojson) return null

  return (
    <Source id="heatmap" type="geojson" data={geojson}>
      <Layer
        id="layer-heatmap"
        beforeId={layerBeforeId}
        type="circle"
        source="heatmap"
        paint={{
          'circle-radius': 20,
          'circle-color': [
            'interpolate',
            ['linear'],
            ['get', property],
            ...scale,
          ],
          'circle-opacity': opacity,
        }}
      />
    </Source>
  )
}

import { useEffect, useState } from 'react'
import { Layer, Source } from 'react-map-gl'
import { getGeojsonShapeFile } from '../../service/api'
import { useViewMap } from '../../../MapContext'

export const ShapeFileLayer = ({
  visible = true,
  color = 'blue',
  opacity = 1,
}) => {
  const [geoJsonSource, setGeoJsonSource] = useState(null)
  const { focusOnPosition } = useViewMap()

  const LoadGeoJson = async () => {
    try {
      const { data: geoJsonSource } = await getGeojsonShapeFile()

      const newGeoJsonSource = {
        ...geoJsonSource,
        totalFeatures: geoJsonSource.features.length,
      }
      console.log('getGeojsonShapeFile', newGeoJsonSource)
      setGeoJsonSource(newGeoJsonSource)
    } catch (error) {
      console.log(error)
      setGeoJsonSource(null)
    }
  }

  useEffect(() => {
    LoadGeoJson().catch(error => console.log(error))
  }, [])

  if (!visible || !geoJsonSource) return null

  return (
    <Source id="shapefile" type="geojson" data={geoJsonSource}>
      <Layer
        id="layer-shapefile"
        type="fill"
        source="shapefile"
        paint={{
          'fill-color': color,
          'fill-opacity': opacity,
        }}
      />
    </Source>
  )
}

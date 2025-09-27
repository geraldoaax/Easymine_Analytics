import { useEffect, useState } from 'react'
import { Layer, Source } from 'react-map-gl'
import { getGeojsonSource } from '../../service/api'
import { useViewMap } from '../../../MapContext'

export const SourceLayer = ({ id, visible = true, opacity = 0.5 }) => {
  const [geoJsonSource, setGeoJsonSource] = useState(null)
  const [layerBeforeId, setLayerBeforeId] = useState()

  const { hasLayer, mapStyle } = useViewMap()

  const LoadGeoJson = async () => {
    try {
      const geoJsonSource = await getGeojsonSource({ id })
      setLayerBeforeId(
        hasLayer('line-animation') ? 'line-animation' : undefined
      )
      setGeoJsonSource(geoJsonSource)
    } catch (error) {
      console.log(error)
      setGeoJsonSource(null)
    }
  }

  useEffect(() => {
    setLayerBeforeId(hasLayer('line-animation') ? 'line-animation' : undefined)
  }, [mapStyle])

  useEffect(() => {
    LoadGeoJson().catch(error => console.log(error))
  }, [id])

  if (!visible || !geoJsonSource) return null

  return (
    <Source id="source" type="geojson" data={geoJsonSource}>
      <Layer
        id="layer-source"
        beforeId="layer-source-title"
        type="fill"
        source="source"
        paint={{
          'fill-color': ['get', 'color'],
          'fill-opacity': opacity,
        }}
      />
      <Layer
        id="layer-source-title"
        beforeId={layerBeforeId}
        type="symbol"
        source="source"
        layout={{
          'text-field': ['get', 'title'],
          'text-font': ['Open Sans Semibold', 'Arial Unicode MS Bold'],
          'text-size': 16,
          'text-offset': [0, 1.25],
          'text-anchor': 'top',
        }}
        paint={{
          'text-color': 'white',
          'text-halo-color': 'black',
          'text-halo-width': 2,
        }}
      />
    </Source>
  )
}

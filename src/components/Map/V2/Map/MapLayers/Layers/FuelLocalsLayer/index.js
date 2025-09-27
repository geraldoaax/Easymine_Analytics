import { useEffect, useState } from 'react'
import { Layer, Source } from 'react-map-gl'
import { getGeojsonFuelLocals } from '../../service/api'
import { useViewMap } from '../../../MapContext'

export const FuelLocalsLayer = ({ visible = true, opacity = 0.5 }) => {
  const [geoJsonSource, setGeoJsonSource] = useState(null)
  const [layerBeforeId, setLayerBeforeId] = useState()

  const { hasLayer, mapStyle } = useViewMap()

  const LoadGeoJson = async () => {
    try {
      const geoJsonSource = await getGeojsonFuelLocals()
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
  }, [])

  if (!visible || !geoJsonSource) return null

  return (
    <Source id="fuel-locals" type="geojson" data={geoJsonSource}>
      <Layer
        id="layer-fuel-locals"
        beforeId="layer-fuel-locals-title"
        type="fill"
        source="fuel-locals"
        paint={{
          'fill-color': ['get', 'color'],
          'fill-opacity': opacity,
        }}
      />
      <Layer
        id="layer-fuel-locals-title"
        beforeId={layerBeforeId}
        type="symbol"
        source="fuel-locals"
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

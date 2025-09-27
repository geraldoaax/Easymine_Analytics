import { useEffect, useState } from 'react'
import { Layer, Source } from 'react-map-gl'
import { getGeojsonDestiny } from '../../service/api'
import { useViewMap } from '../../../MapContext'

export const DestinyLayer = ({ id, visible = true, opacity = 0.5 }) => {
  const [geoJsonDestiny, setGeoJsonDestiny] = useState(null)
  const [layerBeforeId, setLayerBeforeId] = useState()

  const { hasLayer, mapStyle } = useViewMap()

  const LoadGeoJson = async () => {
    try {
      const geoJsonDestiny = await getGeojsonDestiny({ id })
      setLayerBeforeId(
        hasLayer('line-animation') ? 'line-animation' : undefined
      )
      setGeoJsonDestiny(geoJsonDestiny)
    } catch (error) {
      console.log(error)
      setGeoJsonDestiny(null)
    }
  }

  useEffect(() => {
    setLayerBeforeId(hasLayer('line-animation') ? 'line-animation' : undefined)
  }, [mapStyle])

  useEffect(() => {
    LoadGeoJson().catch(error => console.log(error))
  }, [id])

  if (!visible || !geoJsonDestiny) return null

  return (
    <Source id="destiny" type="geojson" data={geoJsonDestiny}>
      <Layer
        id="layer-destiny"
        beforeId="layer-destiny-title"
        type="fill"
        source="destiny"
        paint={{
          'fill-color': ['get', 'color'],
          'fill-opacity': opacity,
        }}
      />
      <Layer
        id="layer-destiny-title"
        beforeId={layerBeforeId}
        type="symbol"
        source="destiny"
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

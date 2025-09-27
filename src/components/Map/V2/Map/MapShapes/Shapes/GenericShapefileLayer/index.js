import { useEffect, useState } from 'react'
import { openDB } from 'idb'
import { Layer, Source } from 'react-map-gl'
import { getGeojsonShapeFile } from '../../service/api'
import { useViewMap } from '../../../MapContext'

export const GenericShapefileLayer = ({
  visible = true,
  color = 'blue',
  opacity = 1,
  url,
}) => {
  const [geoJsonSource, setGeoJsonSource] = useState(null)
  const [layerBeforeId, setLayerBeforeId] = useState('')

  const { mapShapes, mapStyle, setIsLoadingShape, hasLayer } = useViewMap()

  const openDatabase = async () => {
    return openDB('GeoJsonDB', 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('geojson')) {
          db.createObjectStore('geojson')
        }
      },
    })
  }

  const LoadGeoJson = async () => {
    try {
      setIsLoadingShape(true)

      const db = await openDatabase()
      const storedGeoJsonSource = await db.get('geojson', url)
      let geoJsonSource = []

      if (storedGeoJsonSource) {
        geoJsonSource = storedGeoJsonSource
        setGeoJsonSource(geoJsonSource)
      } else {
        const geoJsonObject = await getGeojsonShapeFile({ filename: url })
        geoJsonSource = JSON.parse(geoJsonObject)
        const newGeoJsonSource = {
          ...geoJsonSource,
          totalFeatures: geoJsonSource?.features.length,
        }

        await db.put('geojson', newGeoJsonSource, url)
        setGeoJsonSource(newGeoJsonSource)
      }

      setLayerBeforeId(hasLayer('line-animation') ? 'line-animation' : '')
      setIsLoadingShape(false)
    } catch (error) {
      console.log(error)
      setIsLoadingShape(false)
      setGeoJsonSource(null)
    }
  }

  useEffect(() => {
    setLayerBeforeId(hasLayer('line-animation') ? 'line-animation' : '')
    LoadGeoJson().catch(error => console.log(error))
  }, [mapShapes])

  useEffect(() => {
    setLayerBeforeId(hasLayer('line-animation') ? 'line-animation' : '')
  }, [mapStyle])

  if (!visible || !geoJsonSource) return null

  return (
    <Source id="shapefile" type="geojson" data={geoJsonSource}>
      <Layer
        id="layer-shapefile"
        type="line"
        beforeId={layerBeforeId}
        source="shapefile"
        paint={{
          'line-color': color,
          'line-opacity': opacity,
        }}
      />
    </Source>
  )
}

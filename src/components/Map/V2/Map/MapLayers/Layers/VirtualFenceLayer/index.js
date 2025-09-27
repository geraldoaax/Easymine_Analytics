import { useEffect, useState } from 'react'
import { Layer, Source } from 'react-map-gl'
import { getGeojsonVirtualFence } from '../../service/api'

export const VirtualFenceLayer = ({
  visible = true,
  color = '#DD0000',
  opacity = 0.5,
}) => {
  const [geoJsonSource, setGeoJsonSource] = useState(null)
  const LoadGeoJson = async () => {
    try {
      const geoJsonSource = await getGeojsonVirtualFence()
      setGeoJsonSource(geoJsonSource)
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
    <Source id="virtual-fence" type="geojson" data={geoJsonSource}>
      <Layer
        id="layer-virtual-fence"
        type="fill"
        source="virtual-fence"
        paint={{
          'fill-color': ['get', 'color'],
          'fill-opacity': opacity,
        }}
      />
      <Layer
        id="layer-virtual-fence-title"
        type="symbol"
        source="virtual-fence"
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

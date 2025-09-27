import { useEffect, useState } from 'react'
import { useMapBounds } from '../useMapBounds'
import { WebMercatorViewport } from 'react-map-gl'

const INITIAL_VIEWPORT = {
  latitude: 0,
  longitude: 0,
  zoom: 13.5,
  bearing: 0,
  pitch: 0,
}

export const useInitialViewport = () => {
  const fitBounds = useMapBounds()
  const [viewport, setViewport] = useState(INITIAL_VIEWPORT)

  useEffect(() => {
    if (
      fitBounds &&
      fitBounds.minLng &&
      fitBounds.minLat &&
      fitBounds.maxLng &&
      fitBounds.maxLat
    ) {
      try {
        const vp = new WebMercatorViewport({})

        const newViewport = vp.fitBounds([
          [fitBounds.minLng, fitBounds.minLat],
          [fitBounds.maxLng, fitBounds.maxLat],
        ])

        setViewport({ ...newViewport, zoom: 13 })
      } catch (error) {
        console.log('MapEquipaments.error', error)
      }
    }
  }, [fitBounds])

  return viewport
}

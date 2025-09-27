import { useEffect, useState } from 'react'
import MapGL from 'react-map-gl'

const TOKEN =
  'pk.eyJ1IjoiYnJ1bm9nb25uY2FsdmVzIiwiYSI6ImNqa3R3cGU1MzAwc2kzcHFrcGRlYmc0NXAifQ.LoA3kbY8I5BEbqr9kOGyWA'

export default function BaseMap({
  children,
  latitude,
  longitude,
  zoom = 13.5,
  height,
  width,
  mapStyle = 'mapbox://styles/mapbox/satellite-v9',
  onMouseMove,
}) {
  const [mapViewport, setMapViewport] = useState({
    latitude: 0,
    longitude: 0,
    zoom: 13.5,
    bearing: 0,
    pitch: 0,
  })

  useEffect(() => {
    setMapViewport(prev => ({
      ...prev,
      latitude: latitude,
      longitude: longitude,
      zoom: zoom,
    }))
  }, [latitude, longitude, zoom])

  return (
    <MapGL
      {...mapViewport}
      attributionControl
      onMouseMove={onMouseMove}
      height={height}
      width={width}
      mapboxApiAccessToken={TOKEN}
      mapStyle={mapStyle}
      onViewportChange={viewport => {
        setMapViewport({
          ...viewport,
        })
      }}
    >
      {children}
    </MapGL>
  )
}

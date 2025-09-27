import MapGL from 'react-map-gl'
import { useViewMap } from '../MapContext'
import { useEffect, useMemo } from 'react'
import { mapStyles } from '../Constants'
import { MapViewFocus } from './components/MapViewFocus'
import { useMapToken } from '../Hooks/useMapToken'

const TOKEN =
  // 'pk.eyJ1IjoiYnJ1bm9nb25uY2FsdmVzIiwiYSI6ImNqa3R3cGU1MzAwc2kzcHFrcGRlYmc0NXAifQ.LoA3kbY8I5BEbqr9kOGyWA'
  'pk.eyJ1IjoiaW5zdGFsZWFheCIsImEiOiJja2hhbDF0YmwwMm0xMnpsMDVpem44ZDJrIn0.qzJL_1t8MtckMdzJvSnibg'

export const MapView = ({ children, ...props }) => {
  const {
    viewport,
    updateViewport,
    mapRef,
    mapStyle,
    setIsFullScreen,
    mapEventListeners,
  } = useViewMap()

  const token = useMapToken()

  const isEmpty = useMemo(() => mapStyle.layer === mapStyles['-1'], [
    mapStyle.layer,
  ])


  useEffect(() => {
    if (!isEmpty) return
    if (mapRef.current?.getMap) {
      const map = mapRef.current.getMap()
      const id = setTimeout(() => {
        try {
          map.removeLayer('satellite')
        } catch (error) { }
      }, 500)
      return () => clearTimeout(id)
    }
  }, [isEmpty])

  if (!token || token === '') return null

  return (
    <MapGL
      {...viewport}
      {...props}
      // height="100vh"
      height="100%"
      width="100%"
      attributionControl
      onError={error => { console.log('map.error', error) }}
      mapboxApiAccessToken={token}
      mapStyle={isEmpty ? mapStyles['-1'] : mapStyle.layer}
      onResize={() => {
        setIsFullScreen(!!document.fullscreenElement)
      }}
      onClick={e => {
        mapEventListeners.dispatchEvent('click', e)
      }}
      onMouseMove={e => {
        mapEventListeners.dispatchEvent('mousemove', e)
      }}
      onViewportChange={viewport => {
        updateViewport({
          ...viewport,
        })
      }}
      ref={mapRef}
    >
      {children}
    </MapGL>
  )
}

MapView.Focus = MapViewFocus

import { useEffect } from 'react'
import { useViewMap } from '../../../MapContext'

export const MapViewFocus = ({
  children,
  monitorViewport,
  latitude,
  longitude,
  zoom,
  reset,
}) => {
  const { focusOnPosition, resetViewport } = useViewMap()

  const changeViewport = () => {
    try {
      if (reset) return resetViewport()

      console.log("focusOnPosition", {
        latitude,
        longitude,
        zoom,
      })
      focusOnPosition({
        latitude,
        longitude,
        zoom,
      })
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    changeViewport()
  }, [monitorViewport])

  return <>{children}</>
}

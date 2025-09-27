import { useEffect } from 'react'
import { useViewMap } from '../../MapContext'

export const SourceImage = ({ children, name, url }) => {
  const { mapRef } = useViewMap()

  useEffect(() => {
    if (!mapRef.current) return

    const map = mapRef.current.getMap()

    map.loadImage(url, (error, image) => {
      if (error) throw error
      if (!map.hasImage(name)) map.addImage(name, image, { sdf: true })
    })

    map.on('style.load', () => {
      map.loadImage(url, (error, image) => {
        if (error) throw error
        if (!map.hasImage(name)) map.addImage(name, image, { sdf: true })
      })
    })
  }, [mapRef])

  return children
}

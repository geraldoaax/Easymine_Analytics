import { useEffect, useState } from 'react'
import { getCoords } from './services/api'

const INITIAL_BOUNDS = {
  minLng: 0,
  minLat: 0,
  maxLng: 0,
  maxLat: 0,
}

export const useMapBounds = initialBounds => {
  const [fitBounds, setFitBounds] = useState(initialBounds || INITIAL_BOUNDS)

  useEffect(() => {
    const getBounds = async () => {
      const newBounds = await getCoords()
      setFitBounds(newBounds)
    }
    getBounds()
  }, [])

  return fitBounds
}

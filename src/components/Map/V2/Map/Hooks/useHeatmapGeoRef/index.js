import { getGeojsonHeatmapGeoRef } from '../../MapLayers/service/api'
import { useEffect, useState } from 'react'

export const useHeatmapGeoRef = ({
  startDate,
  endDate,
  sectorId,
  equipmentId,
  scale,
  property,
  map,
  onLoading,
  onError,
}) => {
  const [geojson, setGeojson] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [isReady, setIsReady] = useState(false)

  const handleLoading = loading => {
    setLoading(loading)
    if (onLoading) onLoading(loading)
  }

  const handleError = error => {
    setError(error)
    if (onError) onError(error)
  }

  const loadGeoJson = async () => {
    try {
      handleLoading(true)
      handleError(null)

      const geoJsonHeatmap = await getGeojsonHeatmapGeoRef({
        startDate,
        endDate,
        property,
        sectorId,
        equipmentId,
      })

      if (map && typeof map === 'function') {
        return setGeojson(map(geoJsonHeatmap))
      }

      setGeojson(geoJsonHeatmap)
    } catch (error) {
      console.log(error)
      handleError(error)
      setGeojson(null)
    } finally {
      handleLoading(false)
    }
  }

  useEffect(() => {
    if (startDate && endDate) {
      setIsReady(true)
      loadGeoJson().catch(error => console.log(error))
    } else {
      setIsReady(false)
    }
  }, [startDate, endDate, sectorId, equipmentId, scale, property])

  return {
    geojson,
    scale,
    property,
    status: {
      loading,
      error,
      isReady,
    },
  }
}

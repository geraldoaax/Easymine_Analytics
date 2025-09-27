import { listMapLayer } from '@/pages/Configuration/registers/MapLayer/services/api'
import { useEffect, useState } from 'react'

export const useShapeFiles = () => {
  const [shapes, setShapes] = useState([]) // Inicialize com o valor desejado ou um array vazio
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState()

  const loadShapes = async () => {
    setLoading(true)
    setError()
    try {
      const result = await listMapLayer()

      const filteredResult = result.filter(
        item => item.Ativo && item.Status && item.URLGeoserver !== ''
      )

      setShapes(filteredResult) // Atualize o estado com o resultado filtrado
    } catch (error) {
      console.log(error)
      setError(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadShapes().catch(error => console.log(error))
  }, [])

  return [shapes, loading, error]
}

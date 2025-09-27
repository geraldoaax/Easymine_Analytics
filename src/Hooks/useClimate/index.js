import { useCallback, useEffect, useState } from "react"
import { getCurrentClimate, setCurrentClimate } from './services/api'

/**
 * @returns {[number|undefined, (value: number) => void]}
 */
export const useClimate = () => {
  const [climateId, setClimateId] = useState()

  const handleChooseClimate = useCallback((value) => {
    setClimateId(value)
    setCurrentClimate(value).catch(console.error)
  }, [])

  const handleFreshClimate = useCallback(() => {
    loadData().catch(console.error)
  }, [])

  const loadData = async () => {
    try {
      const id = await getCurrentClimate()
      setClimateId(id)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    loadData().catch(console.error)
  }, [])

  return [climateId, handleChooseClimate, handleFreshClimate]
}
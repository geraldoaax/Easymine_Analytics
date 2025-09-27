import { useState, useEffect } from 'react'
import { list } from './services/api'
import { AreaOrigemType } from './services/types'

/**
 * 
 * @returns {AreaOrigemType[]}
 */
export const useTerminalAreas = () => {
  const [areas, setAreas] = useState([])

  const loadData = async () => {
    try {
      const response = await list()

      if (!response) {
        return
      }

      setAreas(response)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    loadData().catch(console.error)
  }, [])

  return areas
}
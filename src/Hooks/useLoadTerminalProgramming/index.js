import { useState, useEffect, useCallback, useRef } from 'react';
import { getProgrammingById } from './services/api';
import { ProgrammingType } from './services/types';
import { TUseState } from '@/types'

const UPDATE_INTERVAL = 1000 * 60 * 10 // 10 minutes

/**
 * 
 * @param {number} id 
 * @returns {{data: ProgrammingType[], loading: boolean, forceUpdate: () => void } }
 */
export const useLoadTerminalProgramming = () => {
  const [loading, setLoading] = useState(false)
  /**  @type {TUseState<ProgrammingType[]>} **/
  const [data, setData] = useState([])
  const timerId = useRef()

  const loadData = async () => {
    try {
      setLoading(true)
      const result = await getProgrammingById()
      console.log('result', result)
      setData(Array.isArray(result) ? result : [])
    } catch (error) {
      console.error(error)
    }
    finally {
      setLoading(false)
    }
  }

  const forceUpdate = useCallback(() => {
    loadData().catch(console.error)
  }, [])

  useEffect(() => {
    loadData()
    timerId.current = setInterval(loadData, UPDATE_INTERVAL)
    return () => clearInterval(timerId.current)
  }, [])

  return { data, loading, forceUpdate }
}
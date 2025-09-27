import { useState, useEffect } from 'react'
import { useSelector } from "dva"
import { LoadTerminalIndices } from './types'

/**
 * 
 * @returns {LoadTerminalIndices}
 */
export const useLoadTerminalIndices = () => {

  const [state, setState] = useState([])
  const payload = useSelector(state => state.socket.loadTerminalIndices)

  useEffect(() => {
    setState(payload || [])
  }, [payload])

  return state

}

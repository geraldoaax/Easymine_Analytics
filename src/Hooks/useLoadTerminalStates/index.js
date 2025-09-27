import { useEffect, useState } from "react"
import { useSelector } from "dva"
import { LoadTerminalStates } from './types'

/**
 * 
 * @returns {LoadTerminalStates}
 */
export const useLoadTerminalStates = () => {
  const [state, setState] = useState([])
  const payload = useSelector(state => state.socket.loadTerminalStates)

  useEffect(() => {
    setState(payload || [])
  }, [payload])

  return state
}

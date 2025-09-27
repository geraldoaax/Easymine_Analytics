import { useState } from 'react'

export const usePersistState = (key, initialState) => {
  const [state, setState] = useState(() => {
    const storageValue = localStorage.getItem(key)

    if (typeof storageValue === 'string' && storageValue !== 'undefined') {
      return JSON.parse(storageValue)
    } else {
      return initialState
    }
  })

  const setPersistState = valueOrFunction => {
    setState(prevState => {
      if (typeof valueOrFunction === 'function') {
        const newValue = valueOrFunction(prevState)
        localStorage.setItem(key, JSON.stringify(newValue))
        return newValue
      }

      localStorage.setItem(key, JSON.stringify(valueOrFunction))
      return valueOrFunction
    })
  }

  const clearState = () => {
    localStorage.removeItem(key)
    setState(initialState)
  }

  return [state, setPersistState, clearState]
}

import { useState } from 'react'

export const useMultState = initialStates => {
  let states = []

  for (let i = 0; i < initialStates.length; i++) {
    const [state, setState] = useState(initialStates[i])
    states.push(state)
    states.push(setState)
  }

  const reset = () => {
    for (let i = 0; i < initialStates.length; i++) {
      states[i * 2 + 1](initialStates[i])
    }
  }

  return [...states, reset]
}

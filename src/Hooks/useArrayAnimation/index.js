import { useEffect, useReducer } from 'react'

const arrayAnimationReducer = (state, action) => {
  switch (action.type) {
    case 'NEXT':
      return {
        ...state,
        index: Math.min(state.array.length - 1, state.index + action.step),
        isPlaying: state.index + action.step < state.array.length,
      }
    case 'PREV':
      return {
        ...state,
        index: Math.max(0, state.index - action.step),
        isPlaying: state.index - action.step >= 0,
      }
    case 'PLAY':
      return {
        ...state,
        isPlaying: true,
        delayMs: action.delay || state.delayMs,
        step: 1,
      }
    case 'PAUSE':
      return { ...state, isPlaying: false }
    case 'STOP':
      return { ...state, isPlaying: false, index: -1, data: state.array }
    case 'RESET':
      return { ...state, index: state.array.length ? 0 : -1, step: 1 }
    case 'UPDATE_DELAY':
      return { ...state, delayMs: action.delay }
    case 'UPDATE_DATA':
      if (state.index === -1) return { ...state, data: state.array }
      const sliceData = state.array.slice(0, state.index + 1)
      return { ...state, data: sliceData }
    case 'UPDATE_STEP':
      return { ...state, step: action.step }
    case 'UPDATE_ARRAY':
      return {
        ...state,
        array: action.array,
        index: -1,
        data: action.array,
        isPlaying: false,
      }
    default:
      return state
  }
}

export const useArrayAnimation = (array, defaultDelay = 1000) => {
  if (!Array.isArray(array)) {
    throw new Error(
      `O primeiro parâmetro deve ser do tipo array, mas foi recebido ${typeof array}`
    )
  }

  const initialState = {
    array,
    index: -1,
    delayMs: defaultDelay,
    isPlaying: false,
    data: array,
    step: 1,
  }

  const [state, dispatch] = useReducer(arrayAnimationReducer, initialState)

  const next = (step = 1) => dispatch({ type: 'NEXT', step })
  const prev = (step = 1) => dispatch({ type: 'PREV', step })
  const play = delay => dispatch({ type: 'PLAY', delay })
  const fastForward = () =>
    dispatch({ type: 'UPDATE_STEP', step: state.step + 10 })
  const fastBackward = () =>
    dispatch({ type: 'UPDATE_STEP', step: state.step - 10 })
  const pause = () => dispatch({ type: 'PAUSE' })
  const reset = () => dispatch({ type: 'RESET' })
  const stop = () => dispatch({ type: 'STOP' })
  const updateDelayMs = delay => dispatch({ type: 'UPDATE_DELAY', delay })

  useEffect(() => {
    if (!state.isPlaying) return
    const id = setInterval(() => {
      dispatch({ type: 'NEXT', step: state.step })
    }, state.delayMs)
    return () => clearInterval(id)
  }, [state.isPlaying, state.delayMs, state.step])

  useEffect(() => {
    if (state.array !== array) return dispatch({ type: 'UPDATE_ARRAY', array })

    if (state.index < 0 || state.index >= state.array.length) {
      dispatch({ type: 'PAUSE' })
    } else {
      dispatch({ type: 'UPDATE_DATA' })
    }
  }, [array, state.index])

  return [
    state.data,
    {
      index: state.index,
      delayMs: state.delayMs,
      isPlaying: state.isPlaying,
      total: state.array.length,
      array: state.array,
      isFastForward: state.step > 1,
      isFastBackward: state.step < 1,
      next,
      prev,
      fastForward,
      fastBackward,
      play,
      pause,
      stop,
      reset,
      updateDelayMs,
    },
  ]
}

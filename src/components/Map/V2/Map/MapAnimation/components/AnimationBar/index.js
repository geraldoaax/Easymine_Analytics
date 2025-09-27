import { createContext, useContext } from 'react'
import { AnimationPlay } from '../AnimationPlay'
import { AnimationPause } from '../AnimationPause'
import { AnimationStepBackward } from '../AnimationStepBackward'
import { AnimationStepForward } from '../AnimationStepForward'
import { AnimationFastBackward } from '../AnimationFastBackward'
import { AnimationFastForward } from '../AnimationFastForward'
import { AnimationReset } from '../AnimationReset'
import { AnimationStop } from '../AnimationStop'
import { AnimationIndex } from '../AnimationIndex'
import { AnimationFollow } from '../AnimationFollow'

const Context = createContext()

export const AnimationBar = ({
  animationConfig,
  tracksAnimated,
  tracks,
  children,
}) => {
  if (!tracks || !tracks.length) {
    return null
  }

  return (
    <Context.Provider value={{ ...animationConfig, tracksAnimated, tracks }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
        }}
      >
        {children}
      </div>
    </Context.Provider>
  )
}

AnimationBar.Play = AnimationPlay
AnimationBar.Pause = AnimationPause
AnimationBar.StepBackward = AnimationStepBackward
AnimationBar.StepForward = AnimationStepForward
AnimationBar.FastBackward = AnimationFastBackward
AnimationBar.FastForward = AnimationFastForward
AnimationBar.Reset = AnimationReset
AnimationBar.Stop = AnimationStop
AnimationBar.Index = AnimationIndex
AnimationBar.Follow = AnimationFollow

export const useAnimation = () => {
  const animationConfig = useContext(Context)

  if (!animationConfig) {
    throw new Error('useAnimation must be used within a AnimationBar')
  }

  return animationConfig
}

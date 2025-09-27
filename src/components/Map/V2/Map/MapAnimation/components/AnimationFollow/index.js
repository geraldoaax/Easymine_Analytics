import { EnvironmentFilled, EnvironmentOutlined } from '@ant-design/icons'
import { useAnimation } from '../AnimationBar'
import { AnimationButton } from '../AnimationButton'
import style from './index.less'
import { useViewMap } from '../../../MapContext'
import { useEffect, useState } from 'react'

export const AnimationFollow = () => {
  const { tracks, tracksAnimated } = useAnimation()
  const { focusOnPosition } = useViewMap()
  const [shouldFollow, setShouldFollow] = useState()

  useEffect(() => {
    if (shouldFollow && !_.isEmpty(tracksAnimated)) {
      const last = _.last(tracksAnimated)
      if (!last) return

      focusOnPosition({
        latitude: last.Latitude,
        longitude: last.Longitude,
        zoom: 14,
      })
    }
  }, [shouldFollow, tracks, tracksAnimated])

  return (
    <AnimationButton
      disabled={_.isEmpty(tracks)}
      onClick={() => setShouldFollow(prev => !prev)}
      Icon={
        shouldFollow ? (
          <EnvironmentFilled color="#44D1DD" className={style.icon} />
        ) : (
          <EnvironmentOutlined color="#44D1DD" className={style.icon} />
        )
      }
    />
  )
}

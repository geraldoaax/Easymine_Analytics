import { FastForwardOutlined } from '@ant-design/icons'
import { useAnimation } from '../AnimationBar'
import { AnimationButton } from '../AnimationButton'
import style from './index.less'

export const AnimationFastForward = () => {
  const { fastForward, isPlaying } = useAnimation()

  return (
    <AnimationButton
      disabled={!isPlaying}
      onClick={() => fastForward()}
      Icon={<FastForwardOutlined className={style.icon} />}
    />
  )
}

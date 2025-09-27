import { FastBackwardOutlined } from '@ant-design/icons'
import { useAnimation } from '../AnimationBar'
import { AnimationButton } from '../AnimationButton'
import style from './index.less'

export const AnimationFastBackward = () => {
  const { fastBackward, isPlaying } = useAnimation()

  return (
    <AnimationButton
      disabled={!isPlaying}
      onClick={() => fastBackward()}
      Icon={<FastBackwardOutlined className={style.icon} />}
    />
  )
}

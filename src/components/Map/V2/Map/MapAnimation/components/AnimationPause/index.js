import { PauseOutlined } from '@ant-design/icons'
import { useAnimation } from '../AnimationBar'
import { AnimationButton } from '../AnimationButton'
import style from './index.less'

export const AnimationPause = () => {
  const { pause, isPlaying } = useAnimation()

  return (
    <AnimationButton
      disabled={!isPlaying}
      onClick={() => pause()}
      Icon={<PauseOutlined className={style.icon} />}
    />
  )
}

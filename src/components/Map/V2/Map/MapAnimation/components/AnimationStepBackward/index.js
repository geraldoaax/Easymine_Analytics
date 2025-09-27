import { StepBackwardOutlined } from '@ant-design/icons'
import { useAnimation } from '../AnimationBar'
import { AnimationButton } from '../AnimationButton'
import style from './index.less'

export const AnimationStepBackward = () => {
  const { prev, isPlaying } = useAnimation()

  return (
    <AnimationButton
      disabled={!isPlaying}
      onClick={() => prev(1)}
      Icon={<StepBackwardOutlined className={style.icon} />}
    />
  )
}

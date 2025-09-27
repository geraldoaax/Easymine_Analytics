import { StepForwardOutlined } from '@ant-design/icons'
import { useAnimation } from '../AnimationBar'
import { AnimationButton } from '../AnimationButton'
import style from './index.less'

export const AnimationStepForward = () => {
  const { next, isPlaying } = useAnimation()

  return (
    <AnimationButton
      disabled={!isPlaying}
      onClick={() => next(1)}
      Icon={<StepForwardOutlined className={style.icon} />}
    />
  )
}

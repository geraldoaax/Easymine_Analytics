import { CaretRightOutlined } from '@ant-design/icons'
import { useAnimation } from '../AnimationBar'
import { AnimationButton } from '../AnimationButton'
import style from './index.less'

export const AnimationPlay = () => {
  const { play, isPlaying } = useAnimation()

  return (
    <AnimationButton
      // disabled={isPlaying}
      onClick={() => play()}
      Icon={<CaretRightOutlined className={style.icon} />}
    />
  )
}

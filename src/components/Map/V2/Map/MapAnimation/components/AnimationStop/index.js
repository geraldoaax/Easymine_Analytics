import { useAnimation } from '../AnimationBar'
import { AnimationButton } from '../AnimationButton'
import style from './index.less'

export const AnimationStop = () => {
  const { stop, index } = useAnimation()

  console.log('AnimationStop', index)

  return (
    <AnimationButton
      disabled={index === -1}
      onClick={() => stop()}
      Icon={<div className={style.icon} />}
    />
  )
}

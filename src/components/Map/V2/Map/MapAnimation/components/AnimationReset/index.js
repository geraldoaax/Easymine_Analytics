import { ReloadOutlined } from '@ant-design/icons'
import { useAnimation } from '../AnimationBar'
import { AnimationButton } from '../AnimationButton'
import style from './index.less'

export const AnimationReset = () => {
  const { reset, index } = useAnimation()

  return (
    <AnimationButton
      disabled={index <= 0}
      onClick={() => reset()}
      Icon={<ReloadOutlined className={style.icon} />}
    />
  )
}

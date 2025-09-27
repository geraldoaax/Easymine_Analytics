import { useAnimation } from '../AnimationBar'
import { Typography } from 'antd'
import style from './index.less'

const { Text } = Typography

export const AnimationIndex = () => {
  const { index, total } = useAnimation()

  return (
    <div className={style.container}>
      <div className={style.content}>
        <Text strong className={style['text-index']}>
          {index + 1}
        </Text>
        <Text strong className={style['text-total']}>{`/${total}`}</Text>
      </div>
    </div>
  )
}

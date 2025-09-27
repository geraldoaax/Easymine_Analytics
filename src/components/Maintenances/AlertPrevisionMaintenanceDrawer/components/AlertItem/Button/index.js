import { Button as antdButton } from 'antd'
import classNames from 'classnames'
import { formatMessage } from 'umi'
import styles from './index.less'

export const Button = ({ className, titleId, onClick }) => {
  return (
    <antdButton
      className={classNames(styles.button, className)}
      onClick={onClick}
    >
      {formatMessage({ id: titleId }).toUpperCase()}
    </antdButton>
  )
}

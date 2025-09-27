import { Button as antdButton } from 'antd'
import classNames from 'classnames'
import { formatMessage } from 'umi'
import styles from './index.less'

export const Button = ({ className, titleId, onClick, disabled }) => {
  return (
    <antdButton
      className={classNames(styles.button, className)}
      onClick={onClick}
      disabled={disabled}
    >
      {formatMessage({ id: titleId }).toUpperCase()}
    </antdButton>
  )
}

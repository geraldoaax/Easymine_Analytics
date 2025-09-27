import { Button, Tooltip } from 'antd'
import { useContext } from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'
import { DeleteOutlined } from '@ant-design/icons'

export const ResetButtonDark = ({ onClick, disabled, loading }) => {
  return (
    <Tooltip
      className={styles.Margin}
      title={formatMessage({ id: 'button.Reset' })}
    >
      <Button
        data-test-id="reset-button"
        onClick={onClick}
        className={styles.Button}
        shape="circle"
        disabled={disabled}
        loading={loading}
        icon={<DeleteOutlined />}
      />
    </Tooltip>
  )
}

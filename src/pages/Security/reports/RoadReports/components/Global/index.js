import { Button, Tooltip } from 'antd'
import { formatMessage } from 'umi'
import { GlobalOutlined } from '@ant-design/icons'
import styles from './index.less'



export const Global = ({ onClick }) => {
  return (
    <Tooltip
      className={styles.Margin}
      title={''}
    >
      <Button
        onClick={onClick}
        className={styles.Button}
        shape="circle"
        icon={<GlobalOutlined />}
      ></Button>
    </Tooltip>
  )
}
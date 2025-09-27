import { Typography } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'

const { Text } = Typography

export const Label = ({ descriptionId, value }) => {
  return (
    <div>
      {descriptionId && (
        <Text strong className={styles.description}>
          {formatMessage({ id: descriptionId })}:
        </Text>
      )}
      <Text>{value}</Text>
    </div>
  )
}

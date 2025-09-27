import { Typography } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'

const { Text } = Typography

export const Label = ({ descriptionId, value, valueColor }) => {
  return (
    <div>
      {descriptionId && (
        <Text strong className={styles.description}>
          {formatMessage({ id: descriptionId })}:
        </Text>
      )}
      <Text
        style={{ color: valueColor }}
      >{value}</Text>
    </div>
  )
}

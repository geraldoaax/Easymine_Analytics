import { Typography } from 'antd'
import { formatMessage } from 'umi'

const { Text } = Typography

export const ColorText = ({
  title,
  titleId,
  color = '#909090',
  style,
  onClick,
}) => (
  <Text
    style={{
      color: color,
      paddingLeft: '5px',
      margin: '5px',
      fontSize: 11,
      ...style,
    }}
    onClick={onClick}
  >
    {titleId ? formatMessage({ id: titleId }) : title}
  </Text>
)

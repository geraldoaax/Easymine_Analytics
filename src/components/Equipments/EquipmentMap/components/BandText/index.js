import { Row, Typography } from 'antd'
const { Text } = Typography

export const BandText = ({
  children,
  strong = false,
  color = '#ddd',
  fontSize = '1rem',
}) => {
  return (
    <Row justify="center">
      <Text strong={strong} style={{ color, fontSize, paddingInline: 10 }}>
        {children}
      </Text>
    </Row>
  )
}

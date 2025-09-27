import { Col, Row, Typography } from 'antd'

const { Text } = Typography

const CardInfo = ({ label, value, icon }) => (
  <Row>
    <Col span={16} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
      {icon}
      <Text>{label}:</Text>
    </Col>
    <Col span={8}>
      <Text strong>{value}</Text>
    </Col>
  </Row>
)

export default CardInfo

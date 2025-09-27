import { Col, Row } from 'antd'

export const Right = ({ children }) => {
  return (
    <Col>
      <Row style={{ paddingTop: 20 }}>{children}</Row>
    </Col>
  )
}

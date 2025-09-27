import { Col } from 'antd'

export const Left = ({ children }) => {
  return (
    <Col style={{ flex: 1 }}>
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column' }}>
        {children}
      </div>
    </Col>
  )
}

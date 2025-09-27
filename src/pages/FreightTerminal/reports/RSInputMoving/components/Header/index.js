import { Col } from 'antd'
import { Filters } from './Filters'

export const Header = () => {
  return (
    <Col styles={{ width: '100%' }}>
      <Filters />
    </Col>
  )
}

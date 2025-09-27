import { Col } from 'antd'
import { ImperativeFilters } from './Filters/ImperativeFilters'

export const Header = () => {
  return (
    <Col style={{ width: '100%', marginBottom: '10px' }}>
      <ImperativeFilters />
    </Col>
  )
}

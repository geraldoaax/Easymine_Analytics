import { Col } from 'antd'
import { Actions } from './Actions'
import { OptionalFilters } from './Filters/OptionalFilters'
import { optionalFiltersVisible } from '../../Settings/OptionalFilters'

export const Header = () => {
  return (
    <Col style={{ width: '100%', marginBottom: '10px' }}>
      <Actions />
      {optionalFiltersVisible && <OptionalFilters />}
    </Col>
  )
}

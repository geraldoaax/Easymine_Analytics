import { ImperativeFilters } from './ImperativeFilters'
import { OptionalFilters } from './OptionalFilters'
import { Col } from 'antd'
import styles from './index.less'

import { optionalFiltersVisible } from '../../../settings/OptionalFilters'


export const Filters = () => {
  return (
    <Col>
      <div className={styles.Row}>
        <ImperativeFilters />
      </div>
      {optionalFiltersVisible && (
        <div className={styles.Row}>
          <OptionalFilters />
        </div>
      )}
    </Col>
  )
}

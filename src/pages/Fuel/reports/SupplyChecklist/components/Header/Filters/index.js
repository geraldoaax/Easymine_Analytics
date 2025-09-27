import { ImperativeFilters } from './ImperativeFilters'
import { Col } from 'antd'
import styles from './index.less'

export const Filters = () => {
  return (
    <Col>
      <div className={styles.Row}>
        <ImperativeFilters />
      </div>

    </Col>
  )
}

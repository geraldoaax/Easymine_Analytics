import { memo, useContext } from 'react'
import { Button, Row } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import { formatMessage } from 'umi'
import styles from './index.less'

import { OperationalControlContext } from '../../Context/OperationalControlContext'
import SelectUserSectors from '@/components/Users/SelectUserSectors'
import {
  ImperativeFilterItem as ImperativeFormItem,
  ImperativeFilterForm as ImperativeForm,
} from '@/components/ImperativeFilterForm'

function Filters() {
  const appContext = useContext(OperationalControlContext)
  const { resetData, loading, Search } = appContext

  async function filterClear() {
    await resetData()
  }

  return (
    <div className={styles.filtersContainer}>
      <Row className={styles.row}>
        <ImperativeForm context={appContext}>
          <ImperativeFormItem name="SetorID" vertical={false}>
            <SelectUserSectors
              style={{ minWidth: 200, borderRadius: '8px !important' }}
            />
          </ImperativeFormItem>
        </ImperativeForm>

        <Button
          className={styles.searchButton}
          onClick={Search}
          loading={loading}
          htmlType="submit"
          icon={<SearchOutlined />}
        >
          {loading
            ? formatMessage({ id: 'buttom.SearchLoading' })
            : formatMessage({ id: 'buttom.Search' })}
        </Button>
      </Row>

      <div className={styles.resetButton}>
        <a onClick={filterClear}>
          {formatMessage({ id: 'dashboard.filter.clear' })}
        </a>
      </div>
    </div>
  )
}

export default memo(Filters)

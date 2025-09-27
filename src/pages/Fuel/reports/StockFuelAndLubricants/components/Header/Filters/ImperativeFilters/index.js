import React, { useContext } from 'react'
import { Row, Col, DatePicker } from 'antd'
import { ReportContext } from '../../../../Context/ReportContext'
import { ResetButton } from '@/components/ResetButton'
import { formatMessage } from 'umi'
import styles from './index.less'

import {
  getDefaultDateTimeFormat,
} from '@/utils/report/tableUtils'
import {
  ImperativeFilterItem as FormItem,
  ImperativeFilterForm as Form,
} from '@/components/ImperativeFilterForm'
import { Toolbar } from './Components/Toolbar'
import { Selectors } from './Components/Selectors'
import { ActionButtons } from './Components/ActionButtons'
import { SearchButton } from '@/components/SearchButton'
export const ImperativeFilters = () => {
  const appcontext = useContext(ReportContext)
  const { ResetImperativeFilters, Search, loading } = appcontext

  return (
    // <Collapsable titleId={'collapse.imperative.filters'} open>
    <Col className={styles.Container}>
      <Row gutter={20}>
        <Toolbar>
          <ResetButton onClick={ResetImperativeFilters} disabled={loading} />
        </Toolbar>
        <Selectors>
          <Form context={appcontext}>
            <FormItem name="dateStart">
              <DatePicker
                showTime={true}
                allowClear={false}
                className={styles.DatePicker}
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.start.placeholder' })}
              />
            </FormItem>
            <FormItem name="dateEnd">
              <DatePicker
                showTime={true}
                allowClear={false}
                className={styles.DatePicker}
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.end.placeholder' })}
              />
            </FormItem>
          </Form>
        </Selectors>
      </Row>
      <ActionButtons>
        <SearchButton loading={loading} disabled={loading} onClick={Search} />
      </ActionButtons>
      {/* </Collapsable> */}
    </Col>
  )
}

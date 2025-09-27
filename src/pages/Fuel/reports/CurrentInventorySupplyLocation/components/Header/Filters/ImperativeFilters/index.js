import React, { useContext } from 'react'
import { Row, Col } from 'antd'
import { ReportContext } from '../../../../Context/ReportContext'
import { ResetButton } from '@/components/ResetButton'
import styles from './index.less'

import {
  ImperativeFilterItem as FormItem,
  ImperativeFilterForm as Form,
} from '@/components/ImperativeFilterForm'
import { Toolbar } from './Components/Toolbar'
import { Selectors } from './Components/Selectors'
import { ActionButtons } from './Components/ActionButtons'
import { SearchButton } from '@/components/SearchButton'

import SelectSupplyPoint from '@/components/Fuel/SelectSupplyPoint'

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
            <FormItem name="TanqueLocalID">
              <SelectSupplyPoint getData={(e) => console.log(e)} allowSelectAll />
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

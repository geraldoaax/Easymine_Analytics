import React, { useContext } from 'react'
import { Row } from 'antd'
import { ReportContext } from '../../../../Context/ReportContext'
import {
  OptionalFilterItem as FilterItem,
  OptionalFilterForm as FilterForm,
} from '@/components/OptionalFilterForm'

import { Collapsable } from '@/components/Collapsable'
import { ResetButton } from '@/components/ResetButton'
import { Toolbar } from './components/Toolbar'
import { Selectors } from './components/Selectors'
import SelectMultipleBase from '@/components/SelectMultipleBase'
import styles from './index.less'

export const OptionalFilters = () => {
  const appContext = useContext(ReportContext)
  const { ResetOptionalFilters } = appContext

  return (
    <Collapsable titleId={'collapse.optional.filters'}>
      <Row>
        <Toolbar>
          <ResetButton onClick={ResetOptionalFilters} />
        </Toolbar>
        <Selectors>
          <FilterForm context={appContext}>
            <FilterItem name={'Tag'}>
              <SelectMultipleBase style={{ minWidth: 220 }} />
            </FilterItem>
          </FilterForm>
        </Selectors>
      </Row>
    </Collapsable>
  )
}
